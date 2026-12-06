/**
 * Minimal Shiprocket client (login + courier serviceability / rates) over fetch. Server only.
 *
 * Env (either is enough):
 *   SHIPROCKET_API_KEY   key / token from the Shiprocket panel (Settings → API), sent as the Bearer token
 *   SHIPROCKET_EMAIL     email of an API user (Shiprocket panel → Settings → API → Configure)
 *   SHIPROCKET_PASSWORD  that API user's password; used to log in, and as a fallback if the key is rejected
 *
 * With neither, shiprocketConfigured() is false and checkout falls back to "delivery quoted after the order".
 */

const API = "https://apiv2.shiprocket.in/v1/external";

const apiKey = () => (process.env.SHIPROCKET_API_KEY ?? "").trim().replace(/^Bearers+/i, "");
const hasLogin = () => Boolean(process.env.SHIPROCKET_EMAIL?.trim() && process.env.SHIPROCKET_PASSWORD?.trim());

export function shiprocketConfigured(): boolean {
  return Boolean(apiKey() || hasLogin());
}

/** Tokens last 10 days; refresh after 9 so a long-running server never uses an expired one. */
const TOKEN_TTL_MS = 9 * 24 * 60 * 60 * 1000;
let token: { value: string; expires: number } | null = null;

/**
 * Bearer token for API calls: the API key if set; otherwise (or when the key is rejected and
 * `force` is true) a token from logging in as the API user.
 */
/** After a failed login, wait this long before trying again (restarting the server also clears it). */
const LOGIN_RETRY_PAUSE_MS = 15 * 60 * 1000;
let loginPausedUntil = 0;
let lastLoginError = "";

/** Set once Shiprocket rejects the API key, so later calls go straight to the email / password login. */
let keyRejected = false;

async function getToken(force = false): Promise<string> {
  if (force && apiKey() && !keyRejected) {
    keyRejected = true;
    console.error("Shiprocket rejected SHIPROCKET_API_KEY; using SHIPROCKET_EMAIL / SHIPROCKET_PASSWORD instead (if set).");
  }
  if (apiKey() && !keyRejected) return apiKey();
  if (!hasLogin()) {
    if (apiKey()) throw new Error("Shiprocket rejected SHIPROCKET_API_KEY (expired or wrong); set a new key or SHIPROCKET_EMAIL / SHIPROCKET_PASSWORD");
    throw new Error("Shiprocket is not configured");
  }
  if (!force && token && token.expires > Date.now()) return token.value;
  // A failed login is not retried for a while: Shiprocket locks the API user after repeated failures.
  if (Date.now() < loginPausedUntil) throw new Error(`Shiprocket login paused after a failure: ${lastLoginError}`);
  const res = await fetch(`${API}/auth/login`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email: process.env.SHIPROCKET_EMAIL?.trim(), password: process.env.SHIPROCKET_PASSWORD?.trim() }),
    cache: "no-store",
  });
  const data = (await res.json().catch(() => ({}))) as { token?: string; message?: string };
  if (!res.ok || !data.token) {
    lastLoginError = `${res.status} ${data.message ?? ""}`.trim();
    loginPausedUntil = Date.now() + LOGIN_RETRY_PAUSE_MS;
    throw new Error(`Shiprocket login failed: ${lastLoginError}`);
  }
  token = { value: data.token, expires: Date.now() + TOKEN_TTL_MS };
  return token.value;
}

/** One courier that can carry the parcel, as Shiprocket quotes it. */
export type CourierRate = {
  id: number;
  name: string;
  /** Freight in rupees, as quoted by Shiprocket for this account. */
  rate: number;
  /** Estimated transit days, when Shiprocket gives one. */
  days: number | null;
  /** Estimated delivery date text, e.g. "Dec 12, 2026". */
  etd: string;
  air: boolean;
  rating: number;
};

type RawCourier = Record<string, unknown>;

const num = (v: unknown): number | null => {
  const n = typeof v === "number" ? v : typeof v === "string" ? parseFloat(v) : NaN;
  return Number.isFinite(n) ? n : null;
};

function toRate(c: RawCourier): CourierRate | null {
  const id = num(c.courier_company_id);
  const rate = num(c.rate) ?? num(c.freight_charge);
  if (id === null || rate === null || rate <= 0) return null;
  const surface = c.is_surface === true || c.is_surface === 1 || String(c.mode ?? "").toLowerCase() === "surface";
  return {
    id,
    name: String(c.courier_name ?? "Courier"),
    rate,
    days: num(c.estimated_delivery_days),
    etd: typeof c.etd === "string" ? c.etd : "",
    air: !surface,
    rating: num(c.rating) ?? 0,
  };
}

/** Short cache so the rate a buyer picked is the rate the server charges a moment later. */
const RATE_TTL_MS = 15 * 60 * 1000;
const rateCache = new Map<string, { at: number; rates: CourierRate[] }>();

/**
 * Couriers that serve pickup → delivery for a prepaid parcel of `weightKg`. Returns [] when the
 * pincode is not serviceable. Throws on network / auth problems.
 */
export async function courierRates(q: { pickup: string; delivery: string; weightKg: number; declaredValue: number }): Promise<CourierRate[]> {
  const key = `${q.pickup}|${q.delivery}|${q.weightKg}|${q.declaredValue}`;
  const hit = rateCache.get(key);
  if (hit && Date.now() - hit.at < RATE_TTL_MS) return hit.rates;

  const params = new URLSearchParams({
    pickup_postcode: q.pickup,
    delivery_postcode: q.delivery,
    weight: String(q.weightKg),
    cod: "0",
    declared_value: String(Math.round(q.declaredValue)),
  });
  const call = async (force: boolean) =>
    fetch(`${API}/courier/serviceability/?${params}`, { headers: { Authorization: `Bearer ${await getToken(force)}` }, cache: "no-store" });

  let res = await call(false);
  if (res.status === 401) res = await call(true); // key or token rejected: log in again (if email / password are set)
  const data = (await res.json().catch(() => ({}))) as { status?: number; message?: string; data?: { available_courier_companies?: RawCourier[] } };
  // Shiprocket answers 404 (or status 404 in the body) when no courier serves the pincode.
  if (res.status === 404 || data.status === 404) return remember(key, []);
  if (!res.ok) throw new Error(`Shiprocket serviceability failed: ${res.status} ${data.message ?? ""}`);
  const rates = (data.data?.available_courier_companies ?? []).map(toRate).filter((r): r is CourierRate => r !== null);
  return remember(key, rates);
}

function remember(key: string, rates: CourierRate[]) {
  if (rateCache.size > 500) rateCache.clear();
  rateCache.set(key, { at: Date.now(), rates });
  return rates;
}
