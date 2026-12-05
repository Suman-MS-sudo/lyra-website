import type { Metadata } from "next";
import Link from "next/link";
import PageNavbar from "@/components/PageNavbar";
import PageFooter from "@/components/PageFooter";
import PageHero from "@/components/page/PageHero";
import Section from "@/components/page/Section";
import FaqList from "@/components/page/FaqList";
import CategoryProductCard from "@/components/page/CategoryProductCard";
import { CtaBand } from "@/components/page/Blocks";
import { IconCheck } from "@/components/store/icons";
import { SITE, vendingMachines, formatINR } from "@/lib/data";
import { RENTAL_PATH } from "@/lib/rental";

const PATH = "/iot-smart-vending-machine-india";
const URL = `${SITE.url}${PATH}`;

const bySlug = (slug: string) => vendingMachines.find((p) => p.slug === slug)!;
const wifi = bySlug("solo-wifi-vending-machine");
const ethernet = bySlug("solo-ethernet-vending-machine");
const rfid = bySlug("solo-rfid-vending-machine");
const qr = bySlug("solo-qr-vending-machine");
const MODELS = [wifi, ethernet, rfid, qr];
const lowest = Math.min(...MODELS.map((p) => p.price));
const highest = Math.max(...MODELS.map((p) => p.price));

const TITLE = "IoT Vending Machine India: Smart Sanitary Pad Vending Machines";
const DESC = `Smart sanitary pad vending machines with IoT: WiFi, Ethernet, RFID and UPI models from ${formatINR(lowest)} + GST. Cashless payments, remote stock monitoring and wired or wireless connectivity.`;

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: [
    "iot vending machine india",
    "smart sanitary pad vending machine",
    "wireless connectivity vending solutions",
    "iot sanitary napkin vending machine",
    "cashless sanitary pad vending machine",
    "upi vending machine india",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    type: "article",
    images: [{ url: `${SITE.url}/images/og-image.jpg`, width: 1200, height: 630, alt: "Lyra IoT sanitary pad vending machines" }],
  },
  twitter: { card: "summary_large_image", title: TITLE, description: DESC, images: [`${SITE.url}/images/og-image.jpg`] },
};

/** Comparison rows. Every value restates the product data in lib/data.ts. */
type Row = { label: string; values: [wifi: string, ethernet: string, rfid: string, qr: string] };
const ROWS: Row[] = [
  { label: "Price (ex-GST)", values: [formatINR(wifi.price), formatINR(ethernet.price), formatINR(rfid.price), formatINR(qr.price)] },
  { label: "How users pay", values: ["UPI QR + ₹5 coin", "UPI QR + ₹5 coin", "RFID card or tag (prepaid or postpaid)", "UPI QR"] },
  { label: "Connectivity", values: ["2.4 GHz WiFi", "Wired Ethernet (LAN)", "Wired network", "SIM card (you recharge it)"] },
  { label: "Needs a SIM", values: ["No", "No", "No", "Yes"] },
  { label: "Live cloud dashboard", values: ["Yes", "Yes", "Yes", "No"] },
  { label: "Low-stock alerts", values: ["Yes", "Yes", "Yes", "No"] },
  { label: "Per-user usage reports", values: ["No", "No", "Yes, per card", "No"] },
];

const faqs = [
  {
    q: "What is an IoT vending machine?",
    a: "An IoT vending machine is connected to the internet, so you can see its stock, sales and status from a browser instead of checking it in person. Lyra's IoT sanitary pad vending machines also take cashless payments and send low-stock alerts.",
  },
  {
    q: "Which Lyra vending machines are IoT-enabled?",
    a: `Three models have a live cloud dashboard: the ${wifi.name} (${formatINR(wifi.price)}), the ${ethernet.name} (${formatINR(ethernet.price)}) and the ${rfid.name} (${formatINR(rfid.price)}). The ${qr.name} (${formatINR(qr.price)}) takes cashless UPI payments over a SIM connection but has no cloud dashboard. Prices are ex-GST.`,
  },
  {
    q: "Do IoT vending machines need a SIM card?",
    a: `The ${wifi.name} uses your 2.4 GHz WiFi, and the ${ethernet.name} and ${rfid.name} use a wired network, so none of them needs a SIM. Only the ${qr.name} uses a SIM card, and you manage its monthly recharge.`,
  },
  {
    q: "What happens if the internet goes down?",
    a: `The ${wifi.name} and ${ethernet.name} keep queuing transactions and sync them when the connection returns. The ${rfid.name} keeps a secure local copy of authorised cards, keeps dispensing and syncs every transaction afterwards with accurate timestamps.`,
  },
  {
    q: "Can I check stock levels remotely?",
    a: "Yes, on the WiFi, Ethernet and RFID models. The cloud dashboard shows stock, sales and machine status from any browser, and sends automatic low-stock alerts so refills are not missed.",
  },
  {
    q: "Which UPI apps work with Lyra machines?",
    a: "Any UPI app, including GPay, PhonePe, Paytm and BHIM. The user scans the QR code on the machine, pays in the app, and one napkin is dispensed once the payment is confirmed.",
  },
  {
    q: "Should I choose WiFi or Ethernet?",
    a: "Choose the Solo WiFi if the washroom has a reliable 2.4 GHz WiFi signal. Choose the Solo Ethernet for hospitals, government buildings and campuses where WiFi is weak or IT policy restricts wireless devices; it plugs into your existing LAN.",
  },
  {
    q: "Can I rent an IoT vending machine instead of buying?",
    a: "Yes. The Solo WiFi, Solo Ethernet and Solo RFID are available on Lyra's all-inclusive monthly rental, which covers installation, servicing, repairs and monitoring.",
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
      name: "Lyra smart sanitary pad vending machines",
      numberOfItems: MODELS.length,
      itemListElement: MODELS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.fullName, url: `${SITE.url}/products/${p.slug}` })),
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Vending Machines", item: `${SITE.url}/products/sanitary-napkin-vending-machines` },
        { "@type": "ListItem", position: 3, name: "IoT smart vending machines", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

function Value({ v }: { v: string }) {
  if (v === "Yes")
    return (
      <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-700" role="img" aria-label="Yes">
        <IconCheck className="h-3.5 w-3.5" strokeWidth={2.4} />
      </span>
    );
  if (v === "No")
    return (
      <span className="text-muted" role="img" aria-label="No">
        —
      </span>
    );
  return <>{v}</>;
}

export default function IotVendingPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageNavbar />
      <main className="bg-canvas">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Vending Machines", href: "/products/sanitary-napkin-vending-machines" }, { label: "IoT smart machines" }]}
          eyebrow="IoT vending machines · India"
          title={<>Smart Sanitary Pad <span className="text-gradient">Vending Machines</span> with IoT</>}
          lead={
            <>
              <p>
                Lyra&apos;s connected vending machines take cashless payments and let you check stock and sales from any browser. Choose WiFi, wired
                Ethernet, RFID cards or a SIM-based UPI model, from <strong className="text-ink">{formatINR(lowest)}</strong> to{" "}
                <strong className="text-ink">{formatINR(highest)}</strong> + GST.
              </p>
              <p className="mt-3 text-sm text-muted">Made in Chennai. Delivery across India, charged by location. 1-year warranty.</p>
            </>
          }
          actions={
            <>
              <Link href="#compare" className="btn btn-primary h-12 px-6">Compare the 4 models</Link>
              <Link href="/contact" className="btn btn-secondary h-12 px-6">Ask which fits</Link>
            </>
          }
          images={[wifi, rfid].map((p) => ({ src: p.image, alt: p.fullName }))}
        />

        <Section kicker="What you get" title="Remote stock monitoring and cashless payments">
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              ["Live cloud dashboard", "See stock levels, sales and whether each machine is online, from any browser. WiFi, Ethernet and RFID models."],
              ["Low-stock alerts", "Automatic alerts tell housekeeping when to refill, so a machine is never left empty."],
              ["Cashless payment", "UPI with GPay, PhonePe or any UPI app, with each payment verified before a napkin drops. Or RFID cards, prepaid or postpaid."],
              ["Works through outages", "If the connection drops, transactions are queued and synced later. The RFID model keeps a local list of authorised cards."],
            ].map(([t, b]) => (
              <div key={t} className="rounded-[20px] border border-line bg-surface p-6">
                <h3 className="font-display text-base font-semibold text-ink">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{b}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section id="compare" tone="subtle" kicker="Compare" title="IoT vending machine comparison">
          <p className="table-hint">Swipe sideways to compare every model →</p>
          <div className="table-scroll overflow-x-auto rounded-[20px] border border-line bg-surface">
            <table className="w-full min-w-[760px] text-sm">
              <thead className="bg-subtle">
                <tr>
                  <th className="sticky left-0 bg-subtle px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Feature</th>
                  {MODELS.map((p) => (
                    <th key={p.slug} className="px-4 py-4 text-center font-display text-[13px] font-semibold text-ink">
                      <Link href={`/products/${p.slug}`} className="hover:text-brand">{p.name}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {ROWS.map((r) => (
                  <tr key={r.label}>
                    <td className="sticky left-0 bg-surface px-5 py-3.5 font-medium text-ink">{r.label}</td>
                    {r.values.map((v, i) => (
                      <td key={i} className="px-4 py-3.5 text-center text-body">
                        <Value v={v} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section kicker="Connectivity" title="Wireless or wired: choosing a connection">
          <div className="grid gap-4 md:grid-cols-2">
            {[
              [wifi, "Wireless. Uses your existing 2.4 GHz WiFi, so there is no SIM or data plan. Best where the washroom has a steady WiFi signal."],
              [ethernet, "Wired LAN. A stable, low-latency link for hospitals, government buildings and campuses where WiFi is weak or restricted by IT policy."],
              [rfid, "Wired network with automatic reconnection. Users tap an RFID card or tag, and every dispense is logged against that card."],
              [qr, "SIM-based. Takes UPI payments without WiFi or a LAN cable. It has no cloud dashboard, and you manage the SIM's monthly recharge."],
            ].map(([p, body]) => {
              const prod = p as typeof wifi;
              return (
                <div key={prod.slug} className="rounded-[20px] border border-line bg-surface p-6">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    <Link href={`/products/${prod.slug}`} className="hover:text-brand">{prod.name}</Link>{" "}
                    <span className="text-base font-medium text-body">· {formatINR(prod.price)} + GST</span>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{body as string}</p>
                </div>
              );
            })}
          </div>
          <p className="mt-8 max-w-4xl text-[15px] leading-relaxed text-body">
            See{" "}
            <Link href="/products/solo-qr-vending-machine#how-upi-works" className="font-medium text-brand hover:underline">how UPI payment works on the Solo QR</Link>, compare all 8 models on
            the <Link href="/sanitary-napkin-vending-machine-price-india" className="font-medium text-brand hover:underline">vending machine price</Link> list, or
            read <Link href="/blog/iot-vending-machine-technology-india" className="font-medium text-brand hover:underline">how IoT vending technology works</Link>.
            The WiFi, Ethernet and RFID models are also available on{" "}
            <Link href={RENTAL_PATH} className="font-medium text-brand hover:underline">monthly rent</Link>.
          </p>
        </Section>

        <section id="models" className="scroll-mt-36 border-y border-line bg-subtle py-14 sm:py-20">
          <div className="lyra-container grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {MODELS.map((p) => (
              <CategoryProductCard key={p.slug} p={p} />
            ))}
          </div>
        </section>

        <Section kicker="FAQ" title="IoT vending machine FAQs" narrow>
          <FaqList items={faqs} />
        </Section>

        <CtaBand
          title="Plan a connected rollout"
          body="Tell us how many washrooms and what network you have. We recommend WiFi, Ethernet, RFID or UPI models to match."
          primary={{ href: "/contact", label: "Talk to sales" }}
        />
      </main>
      <PageFooter />

    </>
  );
}
