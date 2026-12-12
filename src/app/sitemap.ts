import { MetadataRoute } from "next";
import { allProducts, blogPosts, cities } from "@/lib/data";
import { LOCALES, LOCALIZED_PATHS, languageAlternates, localizedPath, type LocalizedPage } from "@/i18n/locales";

const SITE_URL = "https://lyraenterprise.co.in";

/**
 * <lastmod> is the date a page's copy, facts or data last changed. Styling and layout
 * work does not count: Google ignores lastmod once it stops matching real edits.
 * Update the matching date below when you change a page's content.
 */
const TRANSLATIONS_UPDATED = "2026-12-05"; // Hindi, Tamil, Bengali, Telugu and Kannada versions.
const PRODUCTS_UPDATED = "2026-12-12"; // 50/100-napkin models, galleries, specs, prices and delivery terms in lib/data.ts.
const STATES_UPDATED = "2026-10-28"; // State-specific facts and FAQs.

type Entry = [path: string, lastModified: string, changeFrequency: "weekly" | "monthly" | "yearly", priority: number];

const PAGES: Entry[] = [
  ["", "2026-10-27", "weekly", 1.0],
  // Shop
  ["/products", PRODUCTS_UPDATED, "weekly", 0.9],
  ["/products/sanitary-napkin-vending-machines", "2026-12-05", "weekly", 0.9],
  ["/products/sanitary-napkin-incinerators", "2026-10-20", "weekly", 0.9],
  ["/products/vending-incinerator-bundle", "2026-10-20", "monthly", 0.8],
  ["/offers/push-button-micro-combo", "2026-09-25", "monthly", 0.9],
  ["/sanitary-napkin-vending-machine-price-india", "2026-12-05", "monthly", 0.9],
  ["/sanitary-napkin-incinerator-price-india", "2026-12-05", "monthly", 0.8],
  ["/iot-smart-vending-machine-india", "2026-12-05", "monthly", 0.8],
  ["/compare-sanitary-napkin-vending-machines", PRODUCTS_UPDATED, "monthly", 0.8],
  // Rental
  ["/sanitary-napkin-vending-machine-on-rent", "2026-10-27", "monthly", 0.9],
  ["/rental-agreement", "2026-10-26", "yearly", 0.4],
  // Solutions and funding
  ["/solutions", "2026-10-26", "monthly", 0.8],
  ["/solutions/schools-colleges", "2026-10-27", "monthly", 0.8],
  ["/solutions/hospitals", "2026-10-27", "monthly", 0.8],
  ["/solutions/offices", "2026-10-27", "monthly", 0.8],
  ["/solutions/womens-hostels-colleges", "2026-10-27", "monthly", 0.8],
  ["/government-schemes-menstrual-hygiene", "2026-09-30", "monthly", 0.8],
  ["/service-areas", "2026-10-26", "monthly", 0.8],
  // Business and policy
  ["/about", "2026-10-14", "monthly", 0.8],
  ["/contact", "2026-10-14", "monthly", 0.8],
  ["/privacy-policy", "2026-11-09", "yearly", 0.5],
  ["/terms-and-conditions", "2026-12-05", "yearly", 0.5],
  ["/return-policy", "2026-10-27", "yearly", 0.5],
  ["/cancellation-refund-policy", "2026-10-27", "yearly", 0.5],
  ["/shipping-delivery-policy", "2026-12-05", "yearly", 0.5],
];

export default function sitemap(): MetadataRoute.Sitemap {
  const latestPost = blogPosts.map((p) => p.modified).sort().at(-1)!;
  const entries: Entry[] = [
    ...PAGES,
    // Lists below come from lib/data.ts, so a new product, state or post is included automatically.
    ...allProducts.map((p): Entry => [`/products/${p.slug}`, PRODUCTS_UPDATED, "monthly", 0.8]),
    ...cities.map((c): Entry => [`/${c.slug}`, STATES_UPDATED, "monthly", 0.7]),
    ["/blog", latestPost, "weekly", 0.7],
    ...blogPosts.map((p): Entry => [`/blog/${p.slug}`, p.modified, "monthly", 0.7]),
    // Translated versions of the localized pages (hi, ta, bn, te, kn).
    ...(Object.keys(LOCALIZED_PATHS) as LocalizedPage[]).flatMap((page) =>
      LOCALES.filter((l) => l.code !== "en").map((l): Entry => [localizedPath(page, l.code), TRANSLATIONS_UPDATED, "monthly", 0.7]),
    ),
  ];

  // Every version of a localized page lists all its language alternates (xhtml:link hreflang).
  const pageOf = (path: string) =>
    (Object.keys(LOCALIZED_PATHS) as LocalizedPage[]).find((page) => LOCALES.some((l) => localizedPath(page, l.code) === path));

  return entries.map(([path, lastModified, changeFrequency, priority]) => {
    const page = pageOf(path);
    return {
      url: `${SITE_URL}${path}`,
      lastModified,
      changeFrequency,
      priority,
      ...(page ? { alternates: { languages: languageAlternates(page) } } : {}),
    };
  });
}
