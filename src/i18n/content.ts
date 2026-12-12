import { products, vendingMachines, allVendingMachines, cabinetFamilies, incinerators, formatINR, priceInclGst, SITE } from "@/lib/data";
import { RENTAL_ADVANCE_MONTHS, RENTAL_MIN_YEARS, RENTAL_PLANS } from "@/lib/rental";
import type { TranslatedLocale } from "@/i18n/locales";
import hi from "./content/hi.json";
import ta from "./content/ta.json";
import bn from "./content/bn.json";
import te from "./content/te.json";
import kn from "./content/kn.json";

/**
 * Translated copy lives in src/i18n/content/<code>.json (all five files share hi.json's shape).
 * Numbers are never typed into the translations: {placeholders} are filled here from lib/data.ts
 * and lib/rental.ts, so prices, the phone number and rental terms always match the English pages.
 * Run `node scripts/export-translations.mjs` to regenerate translations/review.md after editing.
 */
export type Content = typeof hi;
const CONTENT: Record<TranslatedLocale, Content> = { hi, ta, bn, te, kn };

export function getContent(code: TranslatedLocale): Content {
  return CONTENT[code];
}

const COMBO_PRICE = 25000; // Push Button + Lyra Micro combo (see /offers/push-button-micro-combo).
const min = (xs: number[]) => Math.min(...xs);
const max = (xs: number[]) => Math.max(...xs);

const VALUES: Record<string, string> = {
  lowest: formatINR(min(vendingMachines.map((p) => p.price))),
  highest: formatINR(max(allVendingMachines.map((p) => p.price))),
  lowestGst: formatINR(priceInclGst(min(vendingMachines.map((p) => p.price)))),
  highestGst: formatINR(priceInclGst(max(allVendingMachines.map((p) => p.price)))),
  incLow: formatINR(min(incinerators.map((p) => p.price))),
  incHigh: formatINR(max(incinerators.map((p) => p.price))),
  // Every model in every cabinet size: Solo (25), Duo (50) and Quad (100 napkins).
  count: String(allVendingMachines.length),
  cheapest: [...vendingMachines].sort((a, b) => a.price - b.price)[0].name,
  // Most expensive model (the Quad Ethernet) and the Duo / Quad price ranges.
  highestModel: [...allVendingMachines].sort((a, b) => b.price - a.price)[0].name,
  duoFrom: formatINR(min(cabinetFamilies.map((f) => f.sizes[1].price))),
  duoTo: formatINR(max(cabinetFamilies.map((f) => f.sizes[1].price))),
  quadFrom: formatINR(min(cabinetFamilies.map((f) => f.sizes[2].price))),
  phone: SITE.phoneDisplay,
  email: "sales@lyraenterprise.co.in",
  rentRfid: formatINR(min(RENTAL_PLANS.map((p) => p.prices.rfid))),
  rentIot: formatINR(min(RENTAL_PLANS.map((p) => p.prices.iot))),
  advanceMonths: String(RENTAL_ADVANCE_MONTHS),
  minYears: String(RENTAL_MIN_YEARS),
  combo: formatINR(COMBO_PRICE),
  comboGst: formatINR(priceInclGst(COMBO_PRICE)),
};
for (const plan of RENTAL_PLANS) {
  VALUES[`rentRfid:${plan.cabinet}`] = formatINR(plan.prices.rfid);
  VALUES[`rentIot:${plan.cabinet}`] = formatINR(plan.prices.iot);
}
for (const p of products) {
  VALUES[`price:${p.slug}`] = formatINR(p.price);
  VALUES[`priceGst:${p.slug}`] = formatINR(priceInclGst(p.price));
}

/** Replace {placeholders} with live values. Throws on an unknown one so a typo fails the build. */
export function fill(text: string): string {
  return text.replace(/\{([a-zA-Z:-]+)\}/g, (_, key: string) => {
    const v = VALUES[key];
    if (v === undefined) throw new Error(`Unknown translation placeholder {${key}}`);
    return v;
  });
}
