import type { Metadata } from "next";
import Link from "next/link";
import PageNavbar from "@/components/PageNavbar";
import PageFooter from "@/components/PageFooter";
import Image from "next/image";
import PageHero from "@/components/page/PageHero";
import Section from "@/components/page/Section";
import FaqList from "@/components/page/FaqList";
import { Callout, CtaBand, StatRow } from "@/components/page/Blocks";
import { SITE, vendingMachines, allVendingMachines, incinerators, capacityOptions, CABINETS, formatINR, priceInclGst, type Product } from "@/lib/data";
import AddToCartButton from "@/components/AddToCartButton";
import RentalPlanCards from "@/components/rental/RentalPlanCards";
import { RENTAL_PATH } from "@/lib/rental";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { pageAlternates } from "@/i18n/locales";

const URL = `${SITE.url}/sanitary-napkin-vending-machine-price-india`;
// GSC (Aug–Nov 2026): ~1,240 impressions at avg position 7.8 but 0.48% CTR.
// Searchers type "sanitary vending machine price" / "napkin vending machine price";
// a concrete starting price in the title is what wins the click at positions 6–10.
const lowestVending = Math.min(...vendingMachines.map((p) => p.price));
const highestVending = Math.max(...allVendingMachines.map((p) => p.price));
const lowestIncinerator = Math.min(...incinerators.map((p) => p.price));
const TITLE = `Sanitary Napkin Vending Machine Price in India 2026 | ${formatINR(lowestVending)}–${formatINR(highestVending)}`;
// Listed prices are ex-GST; the table also shows each GST-inclusive total.
const DESC = `Pad vending machine price 2026: ${allVendingMachines.length} models (Solo 25, Duo 50, Quad 100 napkins) from ${formatINR(lowestVending)} to ${formatINR(highestVending)} + 18% GST, delivery extra by location. Incinerators from ${formatINR(lowestIncinerator)}.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: [
    "sanitary napkin vending machine price in india",
    "sanitary pad vending machine price",
    "napkin vending machine price",
    "automatic sanitary napkin dispenser price",
    "coin operated sanitary pad vending machine price",
    "upi qr sanitary pad vending machine price",
    "sanitary napkin incinerator machine price",
    "sanitary pad incinerator price",
  ],
  alternates: pageAlternates("price", "en"),
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    type: "article",
    images: [{ url: `${SITE.url}/images/og-image.jpg`, width: 1200, height: 630, alt: "Lyra Enterprises price list" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [`${SITE.url}/images/og-image.jpg`],
  },
};

const lowest = Math.min(...vendingMachines.map((p) => p.price));
const highest = Math.max(...allVendingMachines.map((p) => p.price));
const cheapest = vendingMachines.find((p) => p.price === lowest)!;
const bySlug = (slug: string) => vendingMachines.find((p) => p.slug === slug)!;

/** "Napkin vending machine price by type": each group links to its product pages. */
const PRICE_TYPES: { type: string; what: string; slugs: string[]; more?: { href: string; label: string } }[] = [
  { type: "Coin", what: "Users pay with coins. Runs offline, with no SIM or internet.", slugs: ["solo-coin-vending-machine", "solo-multi-coin-vending-machine"] },
  { type: "UPI", what: "Users scan a QR code and pay with GPay, PhonePe or any UPI app.", slugs: ["solo-qr-vending-machine"] },
  { type: "RFID", what: "Users tap an RFID card or tag. Prepaid or postpaid cards, with per-card usage reports.", slugs: ["solo-rfid-vending-machine"] },
  {
    type: "IoT",
    what: "UPI and ₹5 coin payment, with a live cloud dashboard for stock and sales over WiFi or Ethernet.",
    slugs: ["solo-wifi-vending-machine", "solo-ethernet-vending-machine"],
    more: { href: "/iot-smart-vending-machine-india", label: "IoT smart vending machines explained" },
  },
  { type: "Free issue", what: "No payment: a button press or a hand wave dispenses one napkin.", slugs: ["push-button-vending-machine", "solo-wave-vending-machine"] },
];
const incLow = Math.min(...incinerators.map((p) => p.price));
const incHigh = Math.max(...incinerators.map((p) => p.price));

const faqs = [
  {
    q: "What is the price of a sanitary napkin vending machine in India?",
    a: `Lyra Enterprises sanitary napkin vending machines cost ${formatINR(lowest)} to ${formatINR(highest)} ex-GST. The Push Button model starts at ${formatINR(lowest)} and the Solo Ethernet IoT model is ${formatINR(highest)}. GST at 18% is extra, and delivery is charged extra based on location.`,
  },
  {
    q: "What is the monthly rent for a sanitary napkin vending machine?",
    a: "Lyra's all-inclusive rental, available across India, is charged per machine per month plus 18% GST: RFID machines ₹999 (Solo, 25 napkins), ₹1,499 (Duo, 50 napkins) or ₹1,999 (Quad, 100 napkins), and IoT WiFi or Ethernet machines ₹1,249, ₹1,749 or ₹2,499. Installation, servicing, repairs, parts, online monitoring and napkin supply are handled by Lyra; the customer only refills napkins. A 3-year minimum agreement applies, with a refundable advance of 6 months' rent per machine (plus GST) paid at signing, whatever the quantity; rent is then paid from installation.",
  },
  {
    q: "Are these prices inclusive of GST?",
    a: "No. All listed prices are ex-GST pricelist MRP. GST at 18% is added at billing. The GST-inclusive amount is shown next to each price in the table above.",
  },
  {
    q: "Does the price include delivery and installation?",
    a: "Delivery is not included in the price: it is charged extra based on your pincode and order weight, and checkout shows live courier options so you can choose economy or express delivery and pay for it with your order. Machines dispatch from our Chennai facility. Installation guidance and remote support are included, and on-site installation is available across Tamil Nadu, Kerala, Karnataka, Andhra Pradesh and Telangana.",
  },
  {
    q: "What is the cheapest sanitary napkin vending machine?",
    a: `The Lyra Push Button at ${formatINR(lowest)} ex-GST is the lowest-priced machine. It runs offline with no SIM, data plan or subscription, and includes usage analytics you can download over its built-in WiFi hotspot.`,
  },
  {
    q: "Is there a discount for bulk or institutional orders?",
    a: `Yes. Volume pricing is available for orders of 5 or more units. Call ${SITE.phoneDisplay} or WhatsApp us for a bulk or institutional quote, including CSR and government purchases through GeM.`,
  },
  {
    q: "How much does a sanitary napkin incinerator cost?",
    a: `Lyra incinerators range from ${formatINR(incLow)} (Micro, 1–5 napkins per cycle) to ${formatINR(incHigh)} (Maxi, 25–50 napkins per cycle) ex-GST.`,
  },
  {
    q: "Do you supply sanitary napkins in bulk for the vending machines?",
    a: `Yes. Lyra supplies XL (280 mm regular flow) and XXL (320 mm heavy flow) individually wrapped sanitary napkins in bulk for institutions, made to fit all Lyra vending machines. Call ${SITE.phoneDisplay} for quantities and a quote.`,
  },
  {
    q: "Is there a combo price for a vending machine and incinerator?",
    a: `Yes. The Push Button vending machine plus Lyra Micro incinerator combo is ₹25,000 + GST, plus delivery charged by location (${formatINR(priceInclGst(25000))} including 18% GST), which covers both dispensing and SWM Rules 2016-compliant disposal in one order.`,
  },
  // The next three answer follow-up questions that show up verbatim in Search
  // Console ("with gst price", "how many years does it last", "how to use").
  {
    q: "What is the price of a sanitary napkin vending machine including GST?",
    a: `Including 18% GST, Lyra vending machines cost ${formatINR(priceInclGst(lowest))} (Push Button) to ${formatINR(priceInclGst(highest))} (Solo Ethernet). For example, the UPI QR model is ${formatINR(19500)} + ${formatINR(19500 * 0.18)} GST = ${formatINR(priceInclGst(19500))}. Delivery is charged extra based on location.`,
  },
  {
    q: "How long does a sanitary napkin vending machine last?",
    a: "Lyra machines use an epoxy-coated sheet-metal or stainless-steel cabinet built for washroom use, and every machine carries a 1-year warranty with spare parts and service available after that. With routine refilling and occasional servicing, institutions typically run them for many years.",
  },
  {
    q: "How do you use a sanitary napkin vending machine?",
    a: "Load individually wrapped napkins into the vertical stack, then the user pays or authorises and one napkin drops into the tray. Depending on the model, that means pressing a button (Push Button), inserting a coin (Solo Coin, Solo Multi), scanning a UPI QR code (Solo QR), tapping an RFID card (Solo RFID) or waving a hand over the sensor (Solo Wave).",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebPage",
      "@id": `${URL}#webpage`,
      url: URL,
      name: TITLE,
      description: DESC,
      inLanguage: "en-IN",
      isPartOf: { "@id": `${SITE.url}/#website` },
      publisher: { "@id": `${SITE.url}/#organization` },
      datePublished: "2026-09-25",
      dateModified: "2026-12-12",
    },
    {
      "@type": "ItemList",
      name: "Lyra Enterprises price list",
      itemListElement: [...allVendingMachines, ...incinerators].map((p, i) => ({
        "@type": "ListItem",
        position: i + 1,
        name: p.fullName,
        url: `${SITE.url}/products/${p.slug}`,
      })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE.url}/products` },
        { "@type": "ListItem", position: 3, name: "Price list", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({
        "@type": "Question",
        name: f.q,
        acceptedAnswer: { "@type": "Answer", text: f.a },
      })),
    },
  ],
};

// Mobile: label/value rows inside each card. Desktop: normal table cells.
const cell =
  "flex items-center justify-between gap-4 border-t border-line py-2 text-body before:text-xs before:font-medium before:text-muted before:content-[attr(data-label)] md:table-cell md:border-0 md:px-5 md:py-4 md:before:content-none";

/** 25 / 50 / 100-napkin prices for each model sold in more than one cabinet size. */
const CAPACITIES = [25, 50, 100] as const;
const capacityRows = vendingMachines
  .map((base) => ({ base, options: capacityOptions(base) }))
  .filter((r) => r.options.length > 1);

function PriceTable({ items, withSpecs }: { items: Product[]; withSpecs?: boolean }) {
  return (
    <div className="md:overflow-hidden md:rounded-[24px] md:border md:border-line md:bg-surface">
      <table className="block w-full text-sm md:table">
        <thead className="hidden bg-subtle md:table-header-group">
          <tr className="text-left">
            <th className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Model</th>
            {withSpecs && <th className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Payment</th>}
            {withSpecs && <th className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Connectivity</th>}
            <th className="px-5 py-4 text-right text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Price (ex-GST)</th>
            <th className="px-5 py-4 text-right text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">With 18% GST</th>
            <th className="px-5 py-4"><span className="sr-only">Add to cart</span></th>
          </tr>
        </thead>
        <tbody className="block space-y-3 md:table-row-group md:space-y-0 md:divide-y md:divide-line">
          {items.map((p) => (
            <tr key={p.slug} className="block rounded-[20px] border border-line bg-surface p-4 md:table-row md:rounded-none md:border-0 md:p-0 md:hover:bg-subtle/60">
              <td className="block pb-3 md:table-cell md:px-5 md:py-4">
                <Link href={`/products/${p.slug}`} className="group flex items-center gap-3">
                  <span className="relative h-14 w-14 flex-none overflow-hidden rounded-xl bg-subtle">
                    <Image src={p.image} alt="" fill sizes="56px" className="object-contain p-1.5" />
                  </span>
                  <span className="font-display text-[15px] font-semibold leading-snug text-ink group-hover:text-brand">{p.fullName}</span>
                </Link>
              </td>
              {withSpecs && <td data-label="Payment" className={cell}>{p.compare?.payment ?? "—"}</td>}
              {withSpecs && <td data-label="Connectivity" className={cell}>{p.compare?.connectivity ?? "—"}</td>}
              <td data-label="Price (ex-GST)" className={`${cell} md:text-right`}>
                <span className="font-display text-base font-semibold text-ink tabular">{formatINR(p.price)}</span>
              </td>
              <td data-label="With 18% GST" className={`${cell} md:text-right tabular`}>{formatINR(priceInclGst(p.price))}</td>
              <td className="block pt-3 md:table-cell md:px-5 md:py-4 md:text-right">
                <AddToCartButton slug={p.slug} name={p.fullName} price={p.price} variant="compact" className="w-full md:w-auto [&_button]:w-full md:[&_button]:w-auto" />
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default function PricePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageNavbar />
      <main className="bg-canvas">
        <PageHero
          topBar={<LanguageSwitcher page="price" current="en" />}
          crumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: "Price list" }]}
          eyebrow="Price list · 2026"
          title={<>Sanitary Napkin Vending Machine <span className="text-gradient">Price in India</span></>}
          lead={
            <>
              <div className="mb-6 rounded-[20px] border border-line bg-surface p-5 text-[16px] leading-relaxed text-ink" role="note" aria-label="Quick answer">
                <p>
                  The cheapest sanitary napkin vending machine is the <Link href={`/products/${cheapest.slug}`} className="font-semibold text-brand hover:underline">{cheapest.name}</Link> at{" "}
                  <strong>{formatINR(lowest)}</strong>. All {allVendingMachines.length} models, across Solo, Duo and Quad cabinets, cost <strong>{formatINR(lowest)} to {formatINR(highest)}</strong>.
                </p>
                <p className="mt-2 text-body">
                  GST is not included: add 18%, which makes {formatINR(priceInclGst(lowest))} to {formatINR(priceInclGst(highest))}. Delivery is charged extra based on location.
                </p>
              </div>
              <p>
                Lyra Enterprises publishes its prices openly. Vending machines range from{" "}
                <strong className="text-ink">{formatINR(lowest)}</strong> to <strong className="text-ink">{formatINR(highest)}</strong> ex-GST, and incinerators from{" "}
                <strong className="text-ink">{formatINR(incLow)}</strong> to <strong className="text-ink">{formatINR(incHigh)}</strong>. Manufactured in Chennai and
                supplied across India.
              </p>
              <p className="mt-3 text-sm text-muted">Prices are ex-GST pricelist MRP. GST at 18% is extra; delivery is charged extra based on location.</p>
              <p className="mt-1 text-sm text-muted">
                Last updated: <time dateTime="2026-12">December 2026</time>
              </p>
            </>
          }
        >
          <div className="mt-10 max-w-2xl">
            <StatRow
              items={[
                { label: "Vending from", value: formatINR(lowest) },
                { label: "Vending up to", value: formatINR(highest) },
                { label: "Incinerator from", value: formatINR(incLow) },
                { label: "Incinerator up to", value: formatINR(incHigh) },
              ]}
            />
          </div>
        </PageHero>

        <Section kicker="Vending machines" title="Sanitary napkin vending machine price list">
          <PriceTable items={vendingMachines} withSpecs />
        </Section>

        <Section id="price-by-capacity" kicker="By capacity" title="Solo, Duo and Quad prices: 25, 50 and 100 napkins">
          <p className="mb-6 max-w-3xl text-[16px] leading-relaxed text-body">
            Every model below comes in three cabinet sizes. The <strong className="text-ink">Solo</strong> has 1 motor and holds 25 napkins; the{" "}
            <strong className="text-ink">Duo</strong> has 2 motors and holds 50 (700 × 340 × 160 mm, 15 kg); the <strong className="text-ink">Quad</strong> has 4 motors and
            holds 100 (700 × 460 × 170 mm, 20 kg). A bigger cabinet means fewer refills in busy washrooms. Prices are ex-GST; tap a price to see that model.
          </p>
          <p className="table-hint">Swipe sideways to see every capacity →</p>
          <div className="table-scroll overflow-x-auto rounded-[22px] border border-line bg-surface">
            <table className="w-full min-w-[560px] text-sm">
              <thead className="bg-subtle">
                <tr>
                  <th className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Model</th>
                  {CAPACITIES.map((c) => (
                    <th key={c} className="px-5 py-4 text-right text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                      {CABINETS[c].name}
                      <span className="block font-normal normal-case tracking-normal">{c} napkins · {CABINETS[c].motors} motor{CABINETS[c].motors > 1 ? "s" : ""}</span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {capacityRows.map(({ base, options }) => (
                  <tr key={base.slug}>
                    <th scope="row" className="px-5 py-3.5 text-left font-display font-semibold text-ink">{base.name.replace(/^Solo /, "")}</th>
                    {CAPACITIES.map((c) => {
                      const o = options.find((x) => x.capacity === c);
                      return (
                        <td key={c} className="px-5 py-3.5 text-right tabular">
                          {o ? (
                            <Link href={`/products/${o.slug}`} aria-label={`${o.name}: ${formatINR(o.price)}`} className="font-semibold text-ink hover:text-brand hover:underline">{formatINR(o.price)}</Link>
                          ) : "—"}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section id="pad-vending-machine-price" tone="subtle" kicker="Pad vending machines" title="Pad vending machine price">
          <div className="grid gap-8 lg:grid-cols-[1fr_1.2fr] lg:gap-14">
            <div className="space-y-4 text-[16px] leading-relaxed text-body">
              <p>
                A sanitary pad vending machine and a sanitary napkin vending machine are the same product. A pad vending machine from Lyra costs{" "}
                <strong className="text-ink">{formatINR(lowest)} to {formatINR(highest)}</strong> before GST. The price depends mainly on how users pay
                (button, coin, UPI, RFID card or hand wave) and whether the machine reports stock and sales online.
              </p>
              <p>
                The standard Solo cabinet holds 25 pads per fill (the Solo Wave holds up to 35). The Push Button, Coin, Multi, RFID, WiFi and Ethernet models also come as a{" "}
                <a href="#price-by-capacity" className="font-semibold text-brand hover:underline">Duo (2 motors, 50 pads) or Quad (4 motors, 100 pads)</a>.
                All carry a 1-year warranty.
              </p>
            </div>
            <ul className="grid gap-2 sm:grid-cols-2">
              {vendingMachines.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/products/${p.slug}`}
                    className="flex h-full items-center justify-between gap-3 rounded-2xl border border-line bg-surface px-4 py-3 transition-colors hover:border-brand"
                  >
                    <span className="text-sm font-semibold text-ink">{p.name}</span>
                    <span className="font-display text-sm font-semibold text-ink tabular">{formatINR(p.price)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </Section>

        <Section id="price-by-type" kicker="By payment type" title="Napkin vending machine price by type">
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {PRICE_TYPES.map((t) => {
              const items = t.slugs.map(bySlug);
              const lo = Math.min(...items.map((p) => p.price));
              const hi = Math.max(...items.map((p) => p.price));
              return (
                <div key={t.type} className="flex flex-col rounded-[20px] border border-line bg-surface p-6">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    {t.type} napkin vending machine price: {lo === hi ? formatINR(lo) : `${formatINR(lo)}–${formatINR(hi)}`}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{t.what}</p>
                  <ul className="mt-4 space-y-1.5 text-sm">
                    {items.map((p) => (
                      <li key={p.slug}>
                        <Link href={`/products/${p.slug}`} className="font-medium text-brand hover:underline">
                          {p.name}
                        </Link>{" "}
                        <span className="text-body">· {formatINR(p.price)} + GST</span>
                      </li>
                    ))}
                  </ul>
                  {t.more && (
                    <Link href={t.more.href} className="mt-4 text-sm font-semibold text-brand hover:underline">
                      {t.more.label} →
                    </Link>
                  )}
                </div>
              );
            })}
          </div>
        </Section>

        <Section
          id="rental"
          tone="subtle"
          kicker="Rental plans"
          title="Sanitary napkin vending machine rent per month"
          lead="Prefer a monthly cost? IoT WiFi, IoT Ethernet and RFID machines are available on rent, priced by napkin capacity."
          action={{ href: RENTAL_PATH, label: "Rental details" }}
        >
          <RentalPlanCards />
        </Section>

        <Section
          kicker="Incinerators"
          title="Sanitary napkin incinerator price list"
          action={{ href: "/sanitary-napkin-incinerator-price-india", label: "Incinerator price guide" }}
        >
          <PriceTable items={incinerators} />
          <div className="mt-8">
            <Callout
              title="Combo: vending machine + incinerator"
              body="Push Button vending machine with Lyra Micro incinerator for ₹25,000 + GST, plus delivery charged by location."
              href="/offers/push-button-micro-combo"
              label="See the combo offer →"
            />
          </div>
        </Section>

        <Section kicker="Total cost" title="What affects the total cost?">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {[
              ["GST", "18% is added to every listed price at billing."],
              ["Delivery", "charged extra based on your pincode and order weight, shown at checkout with economy and express options. Machines dispatch from Chennai and take about 3–7 business days to arrive."],
              ["Running cost", "no Lyra machine needs a SIM card or data plan. The Solo QR and Solo WiFi use your site's 2.4 GHz WiFi, and the Ethernet and RFID models use a wired network."],
              ["Quantity", "volume pricing applies from 5 units. CSR, school and government purchases can also go through GeM."],
              ["Add-ons", "some incinerators support an optional WiFi IoT module for remote temperature logging."],
            ].map(([t, b]) => (
              <div key={t} className="rounded-[20px] border border-line bg-surface p-6">
                <h3 className="font-display text-base font-semibold text-ink">{t}:</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{b}</p>
              </div>
            ))}
          </div>
          <p className="mt-8 max-w-4xl text-[15px] leading-relaxed text-body">
            Not sure which model fits? <Link href="/compare-sanitary-napkin-vending-machines" className="font-medium text-brand hover:underline">Compare every model side by side</Link>, see refills ({" "}<Link href="/products/xl-sanitary-napkin" className="font-medium text-brand hover:underline">XL 280 mm</Link>,{" "}<Link href="/products/xxl-sanitary-napkin" className="font-medium text-brand hover:underline">XXL 320 mm</Link>{" "}), or read our{" "}
            <Link href="/blog/best-sanitary-napkin-vending-machine-india" className="font-medium text-brand hover:underline">comparison of every model</Link>,{" "}
            <Link href="/blog/upi-vs-coin-vending-machine" className="font-medium text-brand hover:underline">UPI vs coin</Link>, or check{" "}
            <Link href="/government-schemes-menstrual-hygiene" className="font-medium text-brand hover:underline">government schemes and CSR funding</Link>{" "}
            that can pay for the purchase.
          </p>
        </Section>

        <Section tone="subtle" kicker="FAQ" title="Price FAQs" narrow>
          <FaqList items={faqs} />
        </Section>

        <CtaBand
          title="Get a quote for your site"
          body="Tell us your location and quantity. We reply with delivery timelines and any volume pricing."
          primary={{ href: "/contact", label: "Request a quote" }}
        />
      </main>
      <PageFooter />
    </>
  );
}
