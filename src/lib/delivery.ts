/**
 * Delivery promise in business days, shared by Product schema, the Merchant Center feed and
 * the Google Customer Reviews opt-in so they cannot disagree. Client-safe (no imports).
 */
export const HANDLING_DAYS = { min: 1, max: 3 };
export const TRANSIT_DAYS = { min: 3, max: 7 };

/**
 * Latest date an order placed now should arrive, as YYYY-MM-DD. Google emails its review survey
 * shortly after this date, so it uses the slowest case: a survey must not reach a buyer before
 * the machine does. Sundays are skipped because Lyra and its transporters work Monday to Saturday.
 */
export function estimatedDeliveryDate(from: Date = new Date()): string {
  const d = new Date(from);
  let remaining = HANDLING_DAYS.max + TRANSIT_DAYS.max;
  while (remaining > 0) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0) remaining--;
  }
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
