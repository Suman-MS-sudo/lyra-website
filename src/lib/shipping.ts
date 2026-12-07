import { getProductBySlug } from "@/lib/data";
import type { Line } from "@/lib/order-core";
import { courierRates, shiprocketConfigured, type CourierRate } from "@/lib/shiprocket";
import type { ShippingOption } from "@/lib/shipping-types";

/**
 * Delivery charge for a cart, priced live by Shiprocket from the factory pincode to the buyer's pincode.
 * Server only. The browser only ever sends the option id it chose; the amount is always re-priced here.
 *
 * Env (all optional):
 *   SHIPROCKET_PICKUP_PINCODE  factory pincode (default 600053, Ambattur, Chennai)
 *   SHIPPING_MARKUP_PCT        % added to Shiprocket's freight, e.g. for packing or GST on freight (default 0)
 */

export const PICKUP_PINCODE = (process.env.SHIPROCKET_PICKUP_PINCODE ?? "").trim() || "600053";

/** 100 napkins weigh about 0.9 kg including packing, so napkin weight scales linearly with quantity. */
export const NAPKIN_KG_PER_100 = 0.9;
/** Couriers bill the higher of actual and volumetric weight: L × B × H (cm) ÷ 5000. */
const VOLUMETRIC_DIVISOR = 5000;
/** Packaging added to each machine / incinerator on top of its catalogue weight. */
export const PACKAGING_KG_PER_UNIT = 1;
/** Fallback for a machine whose weight is not in the catalogue. */
const DEFAULT_UNIT_KG = 10;

/** "700 × 160 × 160 mm" from the product's Dimensions spec, in centimetres. */
function dimsCm(slug: string): [number, number, number] | null {
  const v = getProductBySlug(slug)?.specs.find((s) => s.label === "Dimensions")?.value ?? "";
  const m = v.match(/(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)\s*[×x]\s*(\d+(?:\.\d+)?)\s*mm/i);
  return m ? [Number(m[1]) / 10, Number(m[2]) / 10, Number(m[3]) / 10] : null;
}

/**
 * Chargeable weight of the whole order in kg, rounded up to 0.1 kg. Per machine / incinerator: the higher of
 * (catalogue weight + packaging) and volumetric weight. Napkins: 0.9 kg per 100, packing included.
 */
export function shipmentWeightKg(lines: Line[]): number {
  let kg = 0;
  for (const l of lines) {
    if (l.napkin) {
      kg += (l.qty / 100) * NAPKIN_KG_PER_100;
      continue;
    }
    const actual = (getProductBySlug(l.slug)?.weightKg ?? DEFAULT_UNIT_KG) + PACKAGING_KG_PER_UNIT;
    const d = dimsCm(l.slug);
    const volumetric = d ? (d[0] * d[1] * d[2]) / VOLUMETRIC_DIVISOR : 0;
    kg += Math.max(actual, volumetric) * l.qty;
  }
  return Math.max(0.5, Math.ceil(kg * 10) / 10);
}

const markup = () => {
  const n = parseFloat(process.env.SHIPPING_MARKUP_PCT ?? "");
  return Number.isFinite(n) && n > 0 ? n / 100 : 0;
};

const toOption = (r: CourierRate, label: string, note: string): ShippingOption => ({
  id: `sr-${r.id}`,
  label,
  note,
  courier: r.name,
  mode: r.air ? "air" : "surface",
  days: r.days,
  etd: r.etd,
  amount: Math.ceil(r.rate * (1 + markup())),
});

const byPrice = (a: CourierRate, b: CourierRate) => a.rate - b.rate || (a.days ?? 99) - (b.days ?? 99);
const bySpeed = (a: CourierRate, b: CourierRate) => (a.days ?? 99) - (b.days ?? 99) || a.rate - b.rate;

/**
 * The choices shown to the buyer: the cheapest surface courier ("Economy"), the cheapest air courier
 * ("Express") and, if quicker still, the fastest courier overall. Duplicates are dropped.
 */
export function pickOptions(rates: CourierRate[]): ShippingOption[] {
  const out: ShippingOption[] = [];
  const add = (r: CourierRate | undefined, label: string, note: string) => {
    if (r && !out.some((o) => o.id === `sr-${r.id}`)) out.push(toOption(r, label, note));
  };
  const surface = rates.filter((r) => !r.air).sort(byPrice);
  const air = rates.filter((r) => r.air).sort(byPrice);
  add(surface[0], "Economy", "By road, lowest cost");
  add(air[0], "Express", "By air, faster");
  const fastest = [...rates].sort(bySpeed)[0];
  const quickest = Math.min(...out.map((o) => o.days ?? 99));
  if (fastest && (fastest.days ?? 99) < quickest) add(fastest, "Fastest", "Quickest delivery available");
  // Shiprocket gave rates but none fitted the groups above (e.g. no mode info): offer the cheapest.
  if (!out.length) add([...rates].sort(byPrice)[0], "Standard", "Courier delivery");
  return out.sort((a, b) => a.amount - b.amount);
}

export type ShippingQuote = {
  /** false: Shiprocket not set up, not serviceable or unreachable. Delivery is then quoted after the order. */
  live: boolean;
  options: ShippingOption[];
  weightKg: number;
};

export async function quoteShipping(lines: Line[], pincode: string, declaredValue: number): Promise<ShippingQuote> {
  const weightKg = shipmentWeightKg(lines);
  if (!shiprocketConfigured() || !/^\d{6}$/.test(pincode) || !lines.length) return { live: false, options: [], weightKg };
  try {
    const rates = await courierRates({ pickup: PICKUP_PINCODE, delivery: pincode, weightKg, declaredValue });
    const options = pickOptions(rates);
    return { live: options.length > 0, options, weightKg };
  } catch (e) {
    console.error("Shipping quote error:", e instanceof Error ? e.message : e);
    return { live: false, options: [], weightKg };
  }
}
