import type { Metadata } from "next";
import Link from "next/link";
import PageNavbar from "@/components/PageNavbar";
import PageFooter from "@/components/PageFooter";
import ArticleAside from "@/components/page/ArticleAside";
import Breadcrumb from "@/components/Breadcrumb";
import BlogFaq, { type Faq } from "@/components/BlogFaq";
import CabinetPriceTable from "@/components/page/CabinetPriceTable";
import { SITE, allVendingMachines, cabinetFamilies, cabinetOf, formatINR, postModified, type Product } from "@/lib/data";
import { RENTAL_PATH, RENTAL_PLANS, rupees } from "@/lib/rental";

const SLUG = "solo-vs-duo-vs-quad-napkin-vending-machine";
const URL = `${SITE.url}/blog/${SLUG}`;
const TITLE = "Solo vs Duo vs Quad: Which Napkin Vending Machine Size Do You Need?";
const DESC =
  "Choose a sanitary napkin vending machine size: Solo holds 25 napkins, Duo 50 and Quad 100. Refill math, prices from ₹12,000 to ₹39,000 and rental by size.";

export const metadata: Metadata = {
  title: { absolute: "Solo vs Duo vs Quad Napkin Vending Machine: 25, 50 or 100?" },
  description: DESC,
  keywords: [
    "50 napkin vending machine",
    "100 napkin vending machine",
    "sanitary napkin vending machine capacity",
    "large capacity sanitary pad vending machine",
    "how many napkins does a vending machine hold",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    type: "article",
    images: [{ url: `${SITE.url}/images/og-image.jpg`, width: 1200, height: 630, alt: "Lyra Enterprises" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [`${SITE.url}/images/og-image.jpg`] },
};

const spec = (p: Product, label: string) => p.specs.find((s) => s.label === label)?.value ?? "—";
const coin = cabinetFamilies.find((f) => f.base.slug === "solo-coin-vending-machine")!;
const lowest = Math.min(...allVendingMachines.map((p) => p.price));
const highest = Math.max(...allVendingMachines.map((p) => p.price));
const duoExtra = cabinetFamilies.map((f) => f.sizes[1].price - f.sizes[0].price);
const plan = (cabinet: string) => RENTAL_PLANS.find((p) => p.cabinet === cabinet)!;

/** Days between refills for a given number of napkins taken per day. */
const USES = [5, 10, 20, 40];
const days = (capacity: number, perDay: number) => {
  const d = capacity / perDay;
  return d < 1 ? "Under a day" : `${Math.floor(d * 10) / 10} day${d === 1 ? "" : "s"}`;
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: TITLE,
  description: DESC,
  author: { "@type": "Organization", name: "Lyra Enterprises" },
  publisher: {
    "@type": "Organization",
    name: "Lyra Enterprises",
    url: SITE.url,
    logo: { "@type": "ImageObject", url: `${SITE.url}/images/logo.png`, width: 442, height: 454 },
  },
  datePublished: "2026-12-12",
  dateModified: postModified(SLUG),
  image: [`${SITE.url}${coin.sizes[2].image}`, `${SITE.url}/images/og-image.jpg`],
  mainEntityOfPage: { "@type": "WebPage", "@id": URL },
  url: URL,
  // References to the product pages' own Product schema (full offers live there), not new Products.
  about: coin.sizes.map((p) => ({ "@id": `${SITE.url}/products/${p.slug}#product` })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
    { "@type": "ListItem", position: 3, name: "Solo vs Duo vs Quad", item: URL },
  ],
};

const faqs: Faq[] = [
  {
    q: "What is the difference between Solo, Duo and Quad napkin vending machines?",
    a: "The cabinet size. A Solo has 1 dispensing motor and holds 25 napkins per fill, a Duo has 2 motors and holds 50, and a Quad has 4 motors and holds 100. Payment (push button, coin, multi-coin, RFID, WiFi or Ethernet with UPI) and features are the same in every size.",
  },
  {
    q: "How many napkins does a sanitary napkin vending machine hold?",
    a: "Lyra machines hold 25 napkins in the Solo cabinet, 50 in the Duo and 100 in the Quad. Wall-mounted machines usually hold 25 to 100 napkins; pick the size by how many napkins are taken each day and how often someone can refill it.",
  },
  {
    q: "How much does a 50 or 100 napkin vending machine cost?",
    a: `A Duo (50 napkins) costs ${formatINR(Math.min(...cabinetFamilies.map((f) => f.sizes[1].price)))} to ${formatINR(Math.max(...cabinetFamilies.map((f) => f.sizes[1].price)))} and a Quad (100 napkins) ${formatINR(Math.min(...cabinetFamilies.map((f) => f.sizes[2].price)))} to ${formatINR(highest)}, ex-GST, depending on the payment type. Add 18% GST; delivery is charged by location.`,
  },
  {
    q: "Which models come in Duo and Quad sizes?",
    a: `${cabinetFamilies.map((f) => f.base.name.replace(/^Solo /, "")).join(", ")}. The Solo QR and Solo Wave are made in the Solo (25-napkin) cabinet only.`,
  },
  {
    q: "Can I rent a Duo or Quad vending machine?",
    a: `Yes. Monthly rent plus 18% GST is ${rupees(plan("Solo").prices.rfid)} (Solo), ${rupees(plan("Duo").prices.rfid)} (Duo) or ${rupees(plan("Quad").prices.rfid)} (Quad) for RFID machines, and ${rupees(plan("Solo").prices.iot)}, ${rupees(plan("Duo").prices.iot)} or ${rupees(plan("Quad").prices.iot)} for IoT WiFi or Ethernet machines, with installation, servicing and monitoring included.`,
  },
];

export default function SoloDuoQuadGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageNavbar />
      <main className="bg-canvas">
        <div className="lyra-container grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] xl:gap-20">
          <article className="lyra-article max-w-3xl">
            <Breadcrumb crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: "Solo vs Duo vs Quad" }]} />

            <div className="article-meta mt-8">
              <span className="rounded-full bg-primary-100 px-3 py-1 text-xs font-bold uppercase tracking-widest text-primary-700">Buying Guide</span>
              <span className="ml-3 text-sm text-gray-500">12 December 2026 · 5 min read</span>
            </div>

            <h1 className="mt-5 text-3xl font-bold leading-tight text-gray-900 sm:text-4xl">{TITLE}</h1>

            <p className="mt-4 border-l-4 border-primary-300 pl-5 text-xl leading-relaxed text-gray-600">
              Solo holds 25 napkins, Duo holds 50 and Quad holds 100. The right size is the one that lasts until your next refill round.
            </p>

            <div className="article-body">
              <div className="mt-10 space-y-6 leading-relaxed text-gray-700">
                <div className="rounded-xl border border-gray-200 bg-gray-50 p-5" role="note" aria-label="Quick answer">
                  <p>
                    <strong>Quick answer:</strong> pick a <strong>Solo</strong> (25 napkins) for a small office or a single washroom refilled every day or two, a{" "}
                    <strong>Duo</strong> (50 napkins) for a busy washroom, hostel floor or hospital ward, and a <strong>Quad</strong> (100 napkins) for large
                    campuses, factories and public restrooms where refills happen weekly. Prices run from {formatINR(lowest)} to {formatINR(highest)} + GST.
                  </p>
                </div>

                <h2 className="text-2xl font-bold text-gray-900">What changes between Solo, Duo and Quad?</h2>
                <p>
                  Only the cabinet. Each dispensing motor holds a column of napkins, so more motors means more napkins per fill and a taller machine. The payment
                  options, the electronics and the 1-year warranty stay the same. Here is the Coin model in all three sizes:
                </p>
                <div className="overflow-x-auto rounded-xl border border-gray-200">
                  <table className="w-full min-w-[560px] text-sm">
                    <caption className="sr-only">Coin vending machine in Solo, Duo and Quad cabinets</caption>
                    <thead>
                      <tr className="bg-gray-50">
                        <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-700"></th>
                        {coin.sizes.map((p) => (
                          <th key={p.slug} scope="col" className="px-4 py-3 text-center font-semibold text-gray-700">
                            <Link href={`/products/${p.slug}`} className="text-primary-600 hover:underline">{p.name}</Link>
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {[
                        ["Napkins per fill", (p: Product) => `${p.capacity}`],
                        ["Dispensing motors", (p: Product) => `${cabinetOf(p)?.motors}`],
                        ["Size", (p: Product) => spec(p, "Dimensions")],
                        ["Weight", (p: Product) => spec(p, "Weight")],
                        ["Price (ex-GST)", (p: Product) => formatINR(p.price)],
                      ].map(([label, get], i) => (
                        <tr key={label as string} className={i % 2 ? "bg-gray-50/50" : "bg-white"}>
                          <th scope="row" className="px-4 py-3 text-left font-medium text-gray-600">{label as string}</th>
                          {coin.sizes.map((p) => (
                            <td key={p.slug} className="px-4 py-3 text-center text-gray-700 tabular-nums">{(get as (p: Product) => string)(p)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <h2 className="text-2xl font-bold text-gray-900">How often will you refill?</h2>
                <p>
                  Count how many napkins are taken on a normal day, then divide the cabinet size by it. That is how long a full machine lasts:
                </p>
                <div className="overflow-x-auto rounded-xl border border-gray-200">
                  <table className="w-full min-w-[520px] text-sm">
                    <caption className="sr-only">Days between refills by daily use and cabinet size</caption>
                    <thead>
                      <tr className="bg-gray-50">
                        <th scope="col" className="px-4 py-3 text-left font-semibold text-gray-700">Napkins taken per day</th>
                        <th scope="col" className="px-4 py-3 text-center font-semibold text-gray-700">Solo (25)</th>
                        <th scope="col" className="px-4 py-3 text-center font-semibold text-gray-700">Duo (50)</th>
                        <th scope="col" className="px-4 py-3 text-center font-semibold text-gray-700">Quad (100)</th>
                      </tr>
                    </thead>
                    <tbody>
                      {USES.map((u, i) => (
                        <tr key={u} className={i % 2 ? "bg-gray-50/50" : "bg-white"}>
                          <th scope="row" className="px-4 py-3 text-left font-medium text-gray-600">{u}</th>
                          {[25, 50, 100].map((c) => (
                            <td key={c} className="px-4 py-3 text-center text-gray-700">{days(c, u)}</td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p>
                  If the person who refills the machine visits once a week, aim for a cabinet that lasts at least seven days. A washroom with about 10 napkins a day
                  needs a Quad for weekly refills, while a Solo would need refilling every two or three days. IoT models (
                  <Link href="/products/solo-wifi-vending-machine" className="font-semibold text-primary-600 hover:underline">WiFi</Link> and{" "}
                  <Link href="/products/solo-ethernet-vending-machine" className="font-semibold text-primary-600 hover:underline">Ethernet</Link>) send a low-stock
                  alert, so a smaller cabinet is easier to manage when someone acts on the alert.
                </p>

                <h2 className="text-2xl font-bold text-gray-900">Which size suits which site?</h2>
                <ul className="list-disc space-y-2 pl-6">
                  <li><strong>Solo (25 napkins):</strong> small offices, clinics, a single school washroom, staff rooms. Lowest price and the slimmest cabinet.</li>
                  <li><strong>Duo (50 napkins):</strong> college hostels, hospital wards, busy office floors and school blocks with one shared girls&apos; washroom.</li>
                  <li><strong>Quad (100 napkins):</strong> factories, IT parks, large campuses, railway and bus stations, malls and other public restrooms.</li>
                </ul>
                <p>
                  Several small washrooms are usually better served by several Solo or Duo machines than by one Quad: a machine people have to walk to is a machine
                  they will not use.
                </p>

                <h2 className="text-2xl font-bold text-gray-900">Price of every model in every size</h2>
                <p>Click a price to open that machine&apos;s page with its photos, specifications and delivery options.</p>
              </div>
              <CabinetPriceTable className="mt-6" />
              <div className="mt-8 space-y-6 leading-relaxed text-gray-700">
                <h2 className="text-2xl font-bold text-gray-900">Renting instead of buying</h2>
                <p>
                  Every size is also available on Lyra&apos;s all-inclusive rental. RFID machines rent for {rupees(plan("Solo").prices.rfid)} (Solo),{" "}
                  {rupees(plan("Duo").prices.rfid)} (Duo) or {rupees(plan("Quad").prices.rfid)} (Quad) a month, and IoT WiFi or Ethernet machines for{" "}
                  {rupees(plan("Solo").prices.iot)}, {rupees(plan("Duo").prices.iot)} or {rupees(plan("Quad").prices.iot)}, plus 18% GST. See{" "}
                  <Link href={RENTAL_PATH} className="font-semibold text-primary-600 hover:underline">rental plans</Link> or the{" "}
                  <Link href="/blog/sanitary-napkin-vending-machine-rental-guide" className="font-semibold text-primary-600 hover:underline">rental guide</Link>.
                </p>

                <h2 className="text-2xl font-bold text-gray-900">Our recommendation</h2>
                <p>
                  Start from how often someone can refill the machine, not from the price. If you are unsure, the Duo is the safe middle: twice the stock of a Solo
                  for {formatINR(Math.min(...duoExtra))} to {formatINR(Math.max(...duoExtra))} more. Still deciding? Call <a href={`tel:${SITE.phone.replace(/-/g, "")}`} className="font-semibold text-primary-600 hover:underline">{SITE.phoneDisplay}</a>{" "}
                  with your daily footfall and we will suggest a size and quantity.
                </p>
              </div>
            </div>

            <BlogFaq faqs={faqs} />

            <div className="article-related mt-14">
              <p className="mb-4 text-sm font-bold text-gray-900">Related Articles</p>
              <div className="space-y-3">
                <Link href="/blog/best-sanitary-napkin-vending-machine-india" className="block text-sm text-primary-600 hover:underline">Best Sanitary Napkin Vending Machine in India (2026) →</Link>
                <Link href="/blog/upi-vs-coin-vending-machine" className="block text-sm text-primary-600 hover:underline">UPI QR vs Coin Vending Machine →</Link>
                <Link href="/blog/manual-vs-automatic-napkin-vending-machine" className="block text-sm text-primary-600 hover:underline">Manual vs Automatic Napkin Vending Machine →</Link>
              </div>
            </div>

            <div className="article-cta mt-10">
              <h3 className="mb-2 font-bold text-gray-900">Ready to choose?</h3>
              <p className="mb-4 text-sm text-gray-600">Browse every model by cabinet size, with prices.</p>
              <div className="flex flex-wrap justify-center gap-3">
                <Link href="/products?cab=duo" className="rounded-full bg-gradient-to-r from-primary-600 to-blue-500 px-5 py-2.5 text-sm font-bold text-white">Shop Duo and Quad</Link>
                <Link href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="rounded-full bg-[#15803d] px-5 py-2.5 text-sm font-bold text-white">Ask Our Team</Link>
              </div>
            </div>
          </article>
          <ArticleAside />
        </div>
      </main>
      <PageFooter />
    </>
  );
}
