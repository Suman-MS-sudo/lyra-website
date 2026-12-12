import { allProducts, products, SITE } from "@/lib/data";
import { RENTAL_MODELS, RENTAL_PATH } from "@/lib/rental";

/**
 * Image sitemap — lists each product image against the pages it appears on so
 * Google Images can discover and associate them. Referenced from robots.txt.
 */

export const dynamic = "force-static";
export const revalidate = 86400;

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

const imagesOf = (category: string) => products.filter((p) => p.category === category).map((p) => p.image);
const machines = imagesOf("vending-machine");
const rentalImages = RENTAL_MODELS.map((m) => products.find((p) => p.slug === m.slug)!.image);
const comboImages = ["push-button-vending-machine", "lyra-micro-incinerator"].map((s) => products.find((p) => p.slug === s)!.image);

/** Landing pages that show product photos alongside their own copy. */
const LANDING_PAGES: [string, string[]][] = [
  ["", machines],
  ["/products/sanitary-napkin-vending-machines", machines],
  ["/products/sanitary-napkin-incinerators", imagesOf("incinerator")],
  [RENTAL_PATH, rentalImages],
  ["/offers/push-button-micro-combo", comboImages],
];

export async function GET() {
  const entries = [
    ...LANDING_PAGES.map(
      ([path, images]) => `  <url>
    <loc>${esc(`${SITE.url}${path}`)}</loc>${images
      .map(
        (src) => `
    <image:image>
      <image:loc>${esc(`${SITE.url}${src}`)}</image:loc>
    </image:image>`
      )
      .join("")}
  </url>`
    ),
    ...allProducts.map(
      (p) => `  <url>
    <loc>${esc(`${SITE.url}/products/${p.slug}`)}</loc>
    <image:image>
      <image:loc>${esc(`${SITE.url}${p.image}`)}</image:loc>
    </image:image>${(p.gallery ?? [])
      .map(
        (g) => `
    <image:image>
      <image:loc>${esc(`${SITE.url}${g.src}`)}</image:loc>
    </image:image>`
      )
      .join("")}
  </url>`
    ),
  ].join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">
${entries}
</urlset>`;

  return new Response(xml, {
    headers: {
      "Content-Type": "application/xml; charset=utf-8",
      "Cache-Control": "public, max-age=0, s-maxage=86400",
    },
  });
}
