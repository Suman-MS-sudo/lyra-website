/** Shipping option shown at checkout. Client-safe (no imports). */
export type ShippingOption = {
  /** "sr-<Shiprocket courier id>" */
  id: string;
  /** Economy, Express, Fastest… */
  label: string;
  note: string;
  courier: string;
  mode: "surface" | "air";
  /** Estimated transit days, when known. */
  days: number | null;
  /** Estimated delivery date text from Shiprocket, when known. */
  etd: string;
  /** Delivery charge in whole rupees, added to the payment. */
  amount: number;
};

/** "3–4 days" style text for an option. */
export function etaText(o: Pick<ShippingOption, "days" | "etd">): string {
  if (o.etd) return `Est. delivery ${o.etd.replace(/,?\s*\d{1,2}:\d{2}.*$/, "")}`;
  if (o.days) return `${o.days} day${o.days === 1 ? "" : "s"} in transit`;
  return "";
}

/** Courier name for buyers: drops Shiprocket's weight-slab suffix ("Xpressbees Surface 10kg" → "Xpressbees Surface"), which reads like a limit. */
export const courierDisplayName = (name: string) => name.replace(/\s*\d+(?:\.\d+)?\s*kgs?\b/gi, "").trim() || name;
