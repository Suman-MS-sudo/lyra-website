/**
 * Rental plans: the single source for every page, schema block and FAQ that mentions renting,
 * so the monthly prices can never drift apart. Client-safe (no imports from data.ts).
 */

export const RENTAL_PATH = "/sanitary-napkin-vending-machine-on-rent";
export const RENTAL_GST_RATE = 0.18;

/** Rent depends on the machine type: RFID card machines, or IoT (WiFi / Ethernet) machines with a cloud dashboard. */
export type RentalTier = "rfid" | "iot";

export const RENTAL_TIERS: { id: RentalTier; label: string; machines: string }[] = [
  { id: "rfid", label: "RFID", machines: "Solo RFID" },
  { id: "iot", label: "IoT WiFi / Ethernet", machines: "Solo WiFi or Solo Ethernet" },
];

export type RentalPlan = {
  id: "r25" | "r50" | "r100";
  /** Napkins the machine holds per fill. */
  capacity: number;
  /** Cabinet size, as sold: Solo (1 motor, 25 napkins), Duo (2 motors, 50) or Quad (4 motors, 100). */
  cabinet: "Solo" | "Duo" | "Quad";
  /** Monthly rent per machine in rupees, ex-GST, by machine type. */
  prices: Record<RentalTier, number>;
  name: string;
  idealFor: string;
  popular?: boolean;
};

/** "Solo RFID" on the 50-napkin plan is a "Duo RFID": the model name for the plan's cabinet. */
export function rentalModelName(modelName: string, plan: Pick<RentalPlan, "cabinet">): string {
  return modelName.replace(/^Solo\b/, plan.cabinet);
}

export const RENTAL_PLANS: RentalPlan[] = [
  { id: "r25", capacity: 25, cabinet: "Solo", prices: { rfid: 999, iot: 1249 }, name: "Essential", idealFor: "A single washroom, small office or school block" },
  { id: "r50", capacity: 50, cabinet: "Duo", prices: { rfid: 1499, iot: 1749 }, name: "Plus", idealFor: "Busy washrooms, college hostels and hospital wards", popular: true },
  { id: "r100", capacity: 100, cabinet: "Quad", prices: { rfid: 1999, iot: 2499 }, name: "Max", idealFor: "Large campuses, factories, IT parks and public restrooms" },
];

/** Lowest monthly rent of all (25-napkin RFID). */
export const RENTAL_FROM = Math.min(...RENTAL_PLANS.map((p) => Math.min(p.prices.rfid, p.prices.iot)));
/** Lowest monthly rent for an IoT (WiFi / Ethernet) machine. */
export const RENTAL_IOT_FROM = Math.min(...RENTAL_PLANS.map((p) => p.prices.iot));

/** Machines offered on the rental plans, in display order. */
export const RENTAL_MODELS = [
  {
    slug: "solo-wifi-vending-machine",
    name: "Solo WiFi",
    tech: "IoT · WiFi",
    tier: "iot",
    summary: "UPI QR and coin payment, display and a live cloud dashboard over your WiFi.",
  },
  {
    slug: "solo-ethernet-vending-machine",
    name: "Solo Ethernet",
    tech: "IoT · Ethernet",
    tier: "iot",
    summary: "The same cloud dashboard over a wired LAN connection, for sites where WiFi is unreliable.",
  },
  {
    slug: "solo-rfid-vending-machine",
    name: "Solo RFID",
    tech: "RFID card",
    tier: "rfid",
    summary: "Card-based access for staff and students, with per-card usage reports and no coins.",
  },
] as const satisfies readonly { slug: string; name: string; tech: string; tier: RentalTier; summary: string }[];

export type RentalModel = (typeof RENTAL_MODELS)[number];

/** Monthly rent (ex-GST) for one machine of this type on this plan. */
export const rentFor = (plan: RentalPlan, model: { tier: RentalTier }) => plan.prices[model.tier];

/** "₹999 RFID / ₹1,249 IoT" style label for a plan. */
export const planPriceText = (plan: RentalPlan) => `${rupees(plan.prices.rfid)} (RFID) or ${rupees(plan.prices.iot)} (IoT WiFi / Ethernet)`;

/* ─── Agreement terms ─────────────────────────────────────── */

/**
 * At signing the customer pays only a refundable advance of this many months' rent per machine (plus GST),
 * whatever the quantity. It is held as security and refunded at the end; rent is recharged from installation.
 */
export const RENTAL_ADVANCE_MONTHS = 6;
/** Refundable advance (ex-GST) for one machine at this monthly rent. */
export const advanceFor = (rent: number) => rent * RENTAL_ADVANCE_MONTHS;
/** Minimum agreement length. */
export const RENTAL_MIN_YEARS = 3;

/** Everything the monthly rent covers. Napkin refills are the one exclusion. */
export const RENTAL_INCLUDED = [
  { key: "install", title: "Installation", body: "Lyra's team mounts, wires and sets up the machine at your site and shows your staff how to refill it." },
  { key: "service", title: "Regular servicing", body: "Scheduled preventive maintenance for the whole agreement, so the machine keeps dispensing reliably." },
  { key: "parts", title: "Parts replacement", body: "Worn or faulty parts are repaired or replaced at no extra charge for as long as you rent." },
  { key: "breakdown", title: "Breakdown support", body: "Report a fault by phone or WhatsApp and we fix it, remotely where possible and on-site where needed." },
  { key: "monitor", title: "Live monitoring", body: "Your own login on the Lyra website shows stock level, usage and machine status at any time." },
  { key: "alerts", title: "Regular alerts", body: "Low-stock and fault alerts, so napkins are refilled before the machine runs empty." },
  { key: "updates", title: "Software updates", body: "Firmware and dashboard updates are delivered over the air, with no technician visit needed." },
] as const;

export const RENTAL_EXCLUDED = "Napkin refills, which are purchased from Lyra";

/* ─── The all-inclusive bundle (shared marketing / AEO wording) ─── */

export const RENTAL_BUNDLE_NAME = "All-Inclusive Rental";

/** What Lyra takes care of under the rental, in plain words. */
export const LYRA_DOES = [
  "Supplies the machine (IoT WiFi, IoT Ethernet or RFID)",
  "Installs and sets it up at your site",
  "Services it regularly",
  "Repairs breakdowns and replaces parts",
  "Monitors it online and sends low-stock and fault alerts",
  "Updates its software over the air",
  "Supplies napkin refills whenever you order",
] as const;

/** The customer's only jobs. */
export const CUSTOMER_DOES = ["Refill napkins when the alert comes", "Keep power (and network) switched on", "Pay the monthly rent"] as const;

/**
 * One self-contained sentence that answers "can I rent a sanitary napkin vending machine?" with every key
 * fact, written to be quoted verbatim by search snippets and AI assistants.
 */
export const RENTAL_ANSWER =
  "Lyra Enterprises, a sanitary napkin vending machine manufacturer in Chennai, rents IoT WiFi, IoT Ethernet and RFID sanitary napkin vending machines to schools, colleges, hospitals and offices across India as an all-inclusive bundle. Monthly rent per machine, plus 18% GST: RFID machines ₹999 (Solo, 25 napkins), ₹1,499 (Duo, 50 napkins) or ₹1,999 (Quad, 100 napkins), and IoT WiFi or Ethernet machines ₹1,249, ₹1,749 or ₹2,499. Lyra installs, services, repairs, replaces parts, monitors the machine online and supplies the napkins; the customer's only job is refilling the machine.";

export const RENTAL_SLUGS: ReadonlySet<string> = new Set(RENTAL_MODELS.map((m) => m.slug));

export const rentWithGst = (price: number) => Math.round(price * (1 + RENTAL_GST_RATE) * 100) / 100;

export const rupees = (n: number) =>
  "₹" + n.toLocaleString("en-IN", { minimumFractionDigits: Number.isInteger(n) ? 0 : 2, maximumFractionDigits: 2 });

/* ─── What is paid at signing ─────────────────────────────── */

export type SigningCharge = { lines: { label: string; amount: number }[]; advance: number; base: number; gst: number; total: number };

const round2 = (n: number) => Math.round(n * 100) / 100;

/**
 * Amount due at signing: the refundable advance of RENTAL_ADVANCE_MONTHS months' rent per machine, plus 18% GST,
 * the same for every quantity. It pays no rent: rent is recharged monthly, quarterly or yearly from installation.
 */
export function signingCharge(rent: number, qty: number): SigningCharge {
  const advance = advanceFor(rent) * qty;
  const lines = [{ label: `Refundable advance: ${RENTAL_ADVANCE_MONTHS} months' rent (${rupees(rent)} × ${RENTAL_ADVANCE_MONTHS} × ${qty})`, amount: advance }];
  const gst = round2(advance * RENTAL_GST_RATE);
  return { lines, advance, base: advance, gst, total: round2(advance + gst) };
}

/* ─── Recharge plans (paying rent after signup) ───────────── */

export type RechargePeriod = "monthly" | "quarterly" | "yearly";

export const RECHARGE_PLANS: { id: RechargePeriod; label: string; months: number; discountPct: number; note: string }[] = [
  { id: "monthly", label: "Monthly", months: 1, discountPct: 0, note: "Pay one month at a time" },
  { id: "quarterly", label: "Quarterly", months: 3, discountPct: 5, note: "3 months, save 5% on rent" },
  { id: "yearly", label: "Yearly", months: 12, discountPct: 10, note: "12 months, save 10% on rent" },
];

/** Days a machine keeps working after its paid period ends, before it is locked. */
export const RENTAL_GRACE_DAYS = 7;

export const RECHARGE_PATH = "/rental/recharge";

export type RechargeCharge = { months: number; rent: number; discountPct: number; discount: number; base: number; gst: number; total: number };

/** Price of one recharge for one machine: discount on the rent, then 18% GST. */
export function rechargeCharge(monthlyRent: number, period: RechargePeriod): RechargeCharge {
  const p = RECHARGE_PLANS.find((x) => x.id === period)!;
  const rent = monthlyRent * p.months;
  const discount = round2((rent * p.discountPct) / 100);
  const base = round2(rent - discount);
  const gst = round2(base * RENTAL_GST_RATE);
  return { months: p.months, rent, discountPct: p.discountPct, discount, base, gst, total: round2(base + gst) };
}

/** Plain-English description of the signing options, reused across pages. */
export const RENTAL_SIGNING_TEXT = `a refundable advance of ${RENTAL_ADVANCE_MONTHS} months' rent per machine, plus 18% GST, whatever the number of machines`;

/** One-line terms summary for FAQs, llms.txt-style copy and schema descriptions. */
export const RENTAL_TERMS_TEXT = `Installation, regular servicing, parts replacement, breakdown support, live monitoring and alerts are included; napkin refills are bought from Lyra. A ${RENTAL_MIN_YEARS}-year minimum agreement applies: at signing you pay ${RENTAL_SIGNING_TEXT}, and rent is then paid by monthly, quarterly or yearly recharge from installation.`;

export const RENTAL_SUMMARY = RENTAL_PLANS.map((p) => `${p.capacity}-napkin ${planPriceText(p)} per month`).join(", ");
