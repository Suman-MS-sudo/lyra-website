import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageNavbar from "@/components/PageNavbar";
import PageFooter from "@/components/PageFooter";
import PageHero from "@/components/page/PageHero";
import Section from "@/components/page/Section";
import FaqList from "@/components/page/FaqList";
import { Callout, CtaBand } from "@/components/page/Blocks";
import AddToCartButton from "@/components/AddToCartButton";
import { SITE, incinerators, formatINR, priceInclGst, type Product } from "@/lib/data";
import { HANDLING_DAYS, TRANSIT_DAYS } from "@/lib/delivery";

const PATH = "/sanitary-napkin-incinerator-price-india";
const URL = `${SITE.url}${PATH}`;

// Every number on this page comes from the product data (lib/data.ts), so it can't drift from the product pages.
const spec = (p: Product, label: string) => p.specs.find((s) => s.label === label)?.value ?? "";
const lowest = Math.min(...incinerators.map((p) => p.price));
const highest = Math.max(...incinerators.map((p) => p.price));
const cheapest = incinerators.find((p) => p.price === lowest)!;
const bySlug = (slug: string) => incinerators.find((p) => p.slug === slug)!;
const micro = bySlug("lyra-micro-incinerator");
const mini = bySlug("lyra-mini-incinerator");
const maxi = bySlug("lyra-maxi-incinerator");

const TITLE = `Sanitary Napkin Incinerator Price List 2026 | From ${formatINR(lowest)}`;
const DESC = `Sanitary napkin incinerator price in India: Lyra Micro ${formatINR(micro.price)}, Mini ${formatINR(mini.price)} and Maxi ${formatINR(maxi.price)} + 18% GST, with capacity per cycle and delivery charged by location.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: [
    "sanitary napkin incinerator price",
    "sanitary napkin incinerator price in india",
    "napkin incinerator machine price",
    "sanitary pad incinerator price",
    "sanitary napkin burning machine price",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    type: "article",
    images: [{ url: `${SITE.url}/images/og-image.jpg`, width: 1200, height: 630, alt: "Lyra Enterprises incinerator price list" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [`${SITE.url}/images/og-image.jpg`] },
};

const rows = incinerators.map((p) => ({
  p,
  perCycle: spec(p, "Cycle Capacity"),
  perDay: spec(p, "Daily Capacity").replace(/ \(full load\)$/, ""),
  loading: spec(p, "Loading"),
  weight: spec(p, "Weight"),
  iot: spec(p, "IoT"),
}));

const faqs = [
  {
    q: "What is the price of a sanitary napkin incinerator in India?",
    a: `Lyra sanitary napkin incinerators cost ${formatINR(lowest)} to ${formatINR(highest)} before GST: the Micro is ${formatINR(micro.price)}, the Mini ${formatINR(mini.price)} and the Maxi ${formatINR(maxi.price)}. Including 18% GST, that is ${formatINR(priceInclGst(lowest))} to ${formatINR(priceInclGst(highest))}. Delivery is charged extra based on location.`,
  },
  {
    q: "Which is the cheapest sanitary napkin incinerator?",
    a: `The ${cheapest.name} at ${formatINR(cheapest.price)} + GST. It burns ${spec(cheapest, "Cycle Capacity")} per 30-minute cycle, up to 80 napkins over an 8-hour working day, and suits small schools, clinics and offices.`,
  },
  {
    q: "Are incinerator prices inclusive of GST?",
    a: `No. Listed prices are ex-GST. GST at 18% is added at billing, so the Micro is ${formatINR(priceInclGst(micro.price))}, the Mini ${formatINR(priceInclGst(mini.price))} and the Maxi ${formatINR(priceInclGst(maxi.price))} including GST.`,
  },
  {
    q: "How many napkins can each incinerator burn?",
    a: `Each cycle takes 30 minutes. The Micro burns ${spec(micro, "Cycle Capacity")} per cycle, the Mini ${spec(mini, "Cycle Capacity")} and the Maxi ${spec(maxi, "Cycle Capacity")}. At full load that is up to 80, 240 and 800 napkins over an 8-hour working day.`,
  },
  {
    q: "What does an incinerator cost to run?",
    a: `The only running cost is electricity while a cycle runs. All three models draw ${spec(micro, "Power Consumption")} on a ${spec(micro, "Electrical")} supply, and a start-up timer saves power between cycles.`,
  },
  {
    q: "Is installation included in the price?",
    a: "Installation guidance and remote support are included with every incinerator. On-site installation is available across Tamil Nadu, Kerala, Karnataka, Andhra Pradesh and Telangana. All three models are wall-mounted.",
  },
  {
    q: "Which incinerator size do I need?",
    a: "As a guide: the Micro suits offices with up to 50 women, the Mini suits colleges and offices with 50 to 200 women, and the Maxi suits hospitals, medical colleges and large campuses with 500 or more women. Tell us your daily user count and we will recommend a model.",
  },
  {
    q: "Can I monitor the incinerator remotely?",
    a: "The Mini and Maxi accept an optional WiFi IoT module (no SIM needed) for remote temperature logging. Ask us for its price with your quote. The Micro has no IoT option.",
  },
  {
    q: "Is there a discount on bulk incinerator orders?",
    a: `Yes. Volume pricing applies from 5 units, and schools, CSR programmes and government buyers can also purchase through GeM. Call ${SITE.phoneDisplay} for a quote.`,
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
      datePublished: "2026-12-05",
      dateModified: "2026-12-05",
    },
    {
      "@type": "ItemList",
      name: "Lyra sanitary napkin incinerator price list",
      numberOfItems: incinerators.length,
      itemListElement: incinerators.map((p, i) => ({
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
        { "@type": "ListItem", position: 2, name: "Incinerators", item: `${SITE.url}/products/sanitary-napkin-incinerators` },
        { "@type": "ListItem", position: 3, name: "Incinerator price list", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

const cell =
  "flex items-center justify-between gap-4 border-t border-line py-2 text-body before:text-xs before:font-medium before:text-muted before:content-[attr(data-label)] md:table-cell md:border-0 md:px-5 md:py-4 md:before:content-none";
const th = "px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted";

export default function IncineratorPricePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageNavbar />
      <main className="bg-canvas">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Incinerators", href: "/products/sanitary-napkin-incinerators" }, { label: "Price list" }]}
          eyebrow="Price list · 2026"
          title={<>Sanitary Napkin Incinerator <span className="text-gradient">Price List</span></>}
          lead={
            <>
              <div className="mb-6 rounded-[20px] border border-line bg-surface p-5 text-[16px] leading-relaxed text-ink" role="note" aria-label="Quick answer">
                <p>
                  The cheapest sanitary napkin incinerator is the{" "}
                  <Link href={`/products/${cheapest.slug}`} className="font-semibold text-brand hover:underline">{cheapest.name}</Link> at <strong>{formatINR(lowest)}</strong>.
                  Lyra&apos;s 3 models cost <strong>{formatINR(lowest)} to {formatINR(highest)}</strong>.
                </p>
                <p className="mt-2 text-body">
                  GST is not included: add 18%, which makes {formatINR(priceInclGst(lowest))} to {formatINR(priceInclGst(highest))}. Delivery is charged extra based on location.
                </p>
              </div>
              <p>
                Prices depend on how many napkins each cycle burns. Every model is made in Chennai, wall-mounted and covered by a 1-year warranty.
              </p>
              <p className="mt-3 text-sm text-muted">
                Last updated: <time dateTime="2026-12">December 2026</time>
              </p>
            </>
          }
          images={[maxi, mini].map((p) => ({ src: p.image, alt: p.fullName }))}
        />

        <Section kicker="Price list" title="Incinerator price and capacity">
          <div className="md:overflow-hidden md:rounded-[24px] md:border md:border-line md:bg-surface">
            <table className="block w-full text-sm md:table">
              <thead className="hidden bg-subtle md:table-header-group">
                <tr className="text-left">
                  <th className={th}>Model</th>
                  <th className={th}>Napkins per cycle</th>
                  <th className={th}>Per 8-hour day</th>
                  <th className={`${th} text-right`}>Price (ex-GST)</th>
                  <th className={`${th} text-right`}>With 18% GST</th>
                  <th className="px-5 py-4"><span className="sr-only">Add to cart</span></th>
                </tr>
              </thead>
              <tbody className="block space-y-3 md:table-row-group md:space-y-0 md:divide-y md:divide-line">
                {rows.map(({ p, perCycle, perDay }) => (
                  <tr key={p.slug} className="block rounded-[20px] border border-line bg-surface p-4 md:table-row md:rounded-none md:border-0 md:p-0">
                    <td className="block pb-3 md:table-cell md:px-5 md:py-4">
                      <Link href={`/products/${p.slug}`} className="group flex items-center gap-3">
                        <span className="relative h-14 w-14 flex-none overflow-hidden rounded-xl bg-subtle">
                          <Image src={p.image} alt="" fill sizes="56px" className="object-contain p-1.5" />
                        </span>
                        <span className="font-display text-[15px] font-semibold leading-snug text-ink group-hover:text-brand">{p.fullName}</span>
                      </Link>
                    </td>
                    <td data-label="Napkins per cycle" className={cell}>{perCycle}</td>
                    <td data-label="Per 8-hour day" className={cell}>{perDay}</td>
                    <td data-label="Price (ex-GST)" className={`${cell} md:text-right`}>
                      <span className="font-display text-base font-semibold text-ink tabular">{formatINR(p.price)}</span>
                    </td>
                    <td data-label="With 18% GST" className={`${cell} tabular md:text-right`}>{formatINR(priceInclGst(p.price))}</td>
                    <td className="block pt-3 md:table-cell md:px-5 md:py-4 md:text-right">
                      <AddToCartButton slug={p.slug} name={p.fullName} price={p.price} variant="compact" className="w-full md:w-auto [&_button]:w-full md:[&_button]:w-auto" />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 text-sm text-muted">Each cycle takes 30 minutes. Daily figures assume full loads run back to back.</p>
          <div className="mt-8">
            <Callout
              title="Combo: vending machine + incinerator"
              body="Push Button vending machine with Lyra Micro incinerator for ₹25,000 + GST, plus delivery charged by location."
              href="/offers/push-button-micro-combo"
              label="See the combo offer →"
            />
          </div>
        </Section>

        <Section tone="subtle" kicker="Total cost" title="What affects the cost of an incinerator?">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              ["Capacity", `The main price driver. The Micro burns ${spec(micro, "Cycle Capacity")} per cycle, the Mini ${spec(mini, "Cycle Capacity")} and the Maxi ${spec(maxi, "Cycle Capacity")}.`],
              ["GST", "18% is added to every listed price at billing."],
              ["IoT module", "The Mini and Maxi take an optional WiFi module for remote temperature logging, priced on request."],
              ["Electricity", `The only running cost. Each model draws ${spec(micro, "Power Consumption")} while a cycle runs, and a start-up timer saves power.`],
              ["Quantity", "Volume pricing applies from 5 units. Schools, CSR and government buyers can also order through GeM."],
              ["Delivery", `Charged extra based on your pincode and order weight, shown at checkout with economy and express options. Dispatch takes ${HANDLING_DAYS.min}–${HANDLING_DAYS.max} business days and transit ${TRANSIT_DAYS.min}–${TRANSIT_DAYS.max} business days.`],
            ].map(([t, b]) => (
              <div key={t} className="rounded-[20px] border border-line bg-surface p-6">
                <h3 className="font-display text-base font-semibold text-ink">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{b}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section kicker="Installation" title="Installing a sanitary napkin incinerator">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="space-y-4 text-[16px] leading-relaxed text-body">
              <p>
                All three incinerators mount on a wall near the washroom and run on a standard {spec(micro, "Electrical")} supply. An MCB is built in, and an
                automatic digital controller keeps the burning temperature steady.
              </p>
              <p>
                Installation guidance and remote support come with every unit. On-site installation is available across Tamil Nadu, Kerala, Karnataka, Andhra
                Pradesh and Telangana.
              </p>
            </div>
            <ul className="grid gap-3">
              {rows.map(({ p, loading, weight, iot }) => (
                <li key={p.slug} className="rounded-[20px] border border-line bg-surface p-5">
                  <Link href={`/products/${p.slug}`} className="font-display text-base font-semibold text-ink hover:text-brand">
                    {p.name}
                  </Link>
                  <p className="mt-1 text-sm text-body">
                    {spec(p, "Dimensions")} · {weight} · {loading.toLowerCase()} loading{iot ? " · optional WiFi IoT module" : ""}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <p className="mt-10 max-w-4xl text-[15px] leading-relaxed text-body">
            Need both dispensing and disposal? See the{" "}
            <Link href="/sanitary-napkin-vending-machine-price-india" className="font-medium text-brand hover:underline">vending machine price</Link> list, read{" "}
            <Link href="/blog/napkin-incinerator-vs-sanitary-bin" className="font-medium text-brand hover:underline">incinerator vs sanitary bin</Link>, or check{" "}
            <Link href="/government-schemes-menstrual-hygiene" className="font-medium text-brand hover:underline">government schemes and CSR funding</Link>.
          </p>
        </Section>

        <Section tone="subtle" kicker="FAQ" title="Incinerator price FAQs" narrow>
          <FaqList items={faqs} />
        </Section>

        <CtaBand
          title="Get an incinerator quote"
          body="Tell us your daily user count and location. We recommend Micro, Mini or Maxi and confirm delivery."
          primary={{ href: "/contact", label: "Request a quote" }}
        />
      </main>
      <PageFooter />
    </>
  );
}
