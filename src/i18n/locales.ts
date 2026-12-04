import { SITE } from "@/lib/data";

/** Site languages. English lives at the root; every other language under /<code>/. */
export const LOCALES = [
  { code: "en", hreflang: "en-IN", label: "English" },
  { code: "hi", hreflang: "hi-IN", label: "हिन्दी" },
  { code: "ta", hreflang: "ta-IN", label: "தமிழ்" },
  { code: "bn", hreflang: "bn-IN", label: "বাংলা" },
  { code: "te", hreflang: "te-IN", label: "తెలుగు" },
  { code: "kn", hreflang: "kn-IN", label: "ಕನ್ನಡ" },
] as const;

export type LocaleCode = (typeof LOCALES)[number]["code"];
export type TranslatedLocale = Exclude<LocaleCode, "en">;

/** English paths that have translations. Translations live at /<code><path>. */
export const LOCALIZED_PATHS = {
  price: "/sanitary-napkin-vending-machine-price-india",
  category: "/products/sanitary-napkin-vending-machines",
  schemes: "/government-schemes-menstrual-hygiene",
} as const;
export type LocalizedPage = keyof typeof LOCALIZED_PATHS;

export function localizedPath(page: LocalizedPage, code: LocaleCode): string {
  return code === "en" ? LOCALIZED_PATHS[page] : `/${code}${LOCALIZED_PATHS[page]}`;
}

/** hreflang map for one page: every language (including the page itself) plus x-default (English). */
export function languageAlternates(page: LocalizedPage): Record<string, string> {
  const out: Record<string, string> = {};
  for (const l of LOCALES) out[l.hreflang] = `${SITE.url}${localizedPath(page, l.code)}`;
  out["x-default"] = `${SITE.url}${LOCALIZED_PATHS[page]}`;
  return out;
}

/** Next.js `alternates` for a localized page: a self-referencing canonical plus all hreflang links. */
export function pageAlternates(page: LocalizedPage, code: LocaleCode) {
  return { canonical: `${SITE.url}${localizedPath(page, code)}`, languages: languageAlternates(page) };
}
