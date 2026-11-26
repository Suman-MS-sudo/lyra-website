import type { Metadata } from "next";
import { Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import PageNavbar from "@/components/PageNavbar";
import PageFooter from "@/components/PageFooter";
import PageHero from "@/components/page/PageHero";
import Section from "@/components/page/Section";
import FaqList from "@/components/page/FaqList";
import { CtaBand } from "@/components/page/Blocks";
import RentalPlanCards from "@/components/rental/RentalPlanCards";
import RentalCheckout from "@/components/rental/RentalCheckout";
import { SITE, cities, formatINR, getProductBySlug, type Product } from "@/lib/data";
import RentalIncluded from "@/components/rental/RentalIncluded";
import RentalBundle from "@/components/rental/RentalBundle";
import RentalSummary from "@/components/rental/RentalSummary";
import NapkinQuality from "@/components/NapkinQuality";
import { NAPKIN_QUALITY_ANSWER } from "@/lib/napkin-quality";
import { AGREEMENT_PATH, AGREEMENT_TITLE, AGREEMENT_VERSION, EARLY_TERMINATION_MONTHS, NOTICE_DAYS } from "@/lib/rental-agreement";
import {
  RENTAL_ADVANCE_MONTHS,
  RENTAL_DEPOSIT,
  RENTAL_FROM,
  RENTAL_ADVANCE_MIN_QTY,
  DEPOSIT_OPTIONS,
  signingOption,
  RENTAL_IOT_FROM,
  RENTAL_TIERS,
  RENTAL_MIN_YEARS,
  RENTAL_MODELS,
  RENTAL_PATH,
  RENTAL_PLANS,
  RENTAL_TERMS_TEXT,
  RENTAL_ANSWER,
  RENTAL_BUNDLE_NAME,
  RECHARGE_PATH,
  RECHARGE_PLANS,
  RENTAL_GRACE_DAYS,
  rechargeCharge,
  rentWithGst,
  rupees,
  signingCharge,
} from "@/lib/rental";
import { IconArrowRight, IconBarChart, IconCard, IconCheck, IconDownload, IconLock, IconReceipt, IconWifi } from "@/components/store/icons";

const URL = `${SITE.url}${RENTAL_PATH}`;
const TITLE = `Sanitary Napkin Vending Machine on Rent: All-Inclusive from ₹${RENTAL_FROM}/mo`;
const DESC = `All-inclusive napkin vending machine rental: RFID from ${rupees(RENTAL_FROM)}, IoT WiFi/Ethernet from ${rupees(RENTAL_IOT_FROM)} a month + GST. Lyra installs, services and monitors it; you only refill.`;
const PUBLISHED = "2026-10-26";
const UPDATED = "2026-11-26";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESC,
  keywords: [
    "sanitary napkin vending machine on rent",
    "sanitary napkin vending machine rental",
    "sanitary pad vending machine on rent",
    "napkin vending machine rent per month",
    "sanitary napkin vending machine monthly rental",
    "sanitary pad vending machine lease",
    "iot sanitary napkin vending machine rent",
    "rfid sanitary napkin vending machine rent",
    "sanitary napkin vending machine rental india",
  ],
  alternates: { canonical: URL },
  openGraph: {
    title: TITLE,
    description: DESC,
    url: URL,
    type: "website",
    images: [{ url: `${SITE.url}/images/og-image.jpg`, width: 1200, height: 630, alt: "Lyra sanitary napkin vending machine rental plans" }],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESC,
    images: [`${SITE.url}/images/og-image.jpg`],
  },
};

const models = RENTAL_MODELS.map((m) => ({ ...m, product: getProductBySlug(m.slug) })).filter(
  (m): m is (typeof RENTAL_MODELS)[number] & { product: Product } => Boolean(m.product)
);
const [p25, p50, p100] = RENTAL_PLANS;
const wifi = models.find((m) => m.slug === "solo-wifi-vending-machine")?.product;
const breakEven = wifi ? Math.ceil(wifi.price / p25.prices.iot) : 0;
/** "₹999, ₹1,499 or ₹1,999" for one machine type. */
const tierPrices = (t: "rfid" | "iot", f: (n: number) => number = (n) => n) => RENTAL_PLANS.map((p) => rupees(f(p.prices[t]))).join(", ").replace(/, ([^,]*)$/, " or $1");

const faqs = [
  {
    q: "Which company rents sanitary napkin vending machines in India?",
    a: `${RENTAL_ANSWER} Book online at ${SITE.url}${RENTAL_PATH} or call ${SITE.phoneDisplay}.`,
  },
  {
    q: "Is the vending machine rental available in my city?",
    a: "Yes. Lyra's all-inclusive rental is available across India. Lyra delivers and installs rented machines, services and repairs them, and ships napkin refills to every state, from its manufacturing base in Chennai and offices in Chennai and West Bengal.",
  },
  {
    q: "What does the customer have to do with a rented napkin vending machine?",
    a: "Only refill napkins. Lyra installs the machine, services it regularly, repairs breakdowns, replaces parts, updates its software and monitors it online. The customer loads napkins when a low-stock alert arrives, keeps the machine's power (and network) switched on, and pays the monthly rent. Napkins are ordered from Lyra.",
  },
  {
    q: "Who maintains and repairs a rented sanitary napkin vending machine?",
    a: "Lyra Enterprises does, at no extra charge for the whole agreement: regular servicing, breakdown repairs and replacement of parts that fail through normal wear and tear are covered by the monthly rent. Only loss or damage from misuse, vandalism, theft, fire or water is charged, capped at the machine's list price.",
  },
  {
    q: "What quality are the napkins supplied with a rented machine?",
    a: NAPKIN_QUALITY_ANSWER,
  },
  {
    q: "Where do I get napkins for a rented vending machine?",
    a: "From Lyra. Lyra supplies individually wrapped XL (280 mm) and XXL (320 mm) sanitary napkins made to fit every Lyra machine, and the monitoring dashboard alerts you when stock is low so you can reorder in time. Napkins are billed separately from the rent.",
  },
  {
    q: "What is the rent for a sanitary napkin vending machine?",
    a: `It depends on the machine type and capacity. The Solo RFID rents for ${rupees(p25.prices.rfid)} per month (25 napkins), ${rupees(p50.prices.rfid)} (50 napkins) or ${rupees(p100.prices.rfid)} (100 napkins). The IoT Solo WiFi and Solo Ethernet rent for ${rupees(p25.prices.iot)}, ${rupees(p50.prices.iot)} or ${rupees(p100.prices.iot)} per month. GST at 18% is added, so the monthly totals are ${tierPrices("rfid", rentWithGst)} for RFID and ${tierPrices("iot", rentWithGst)} for IoT.`,
  },
  {
    q: "Which vending machines are available on rent?",
    a: "Three smart models: the Solo WiFi (IoT over WiFi, UPI QR and coin payment with a cloud dashboard), the Solo Ethernet (the same IoT features over a wired LAN connection) and the Solo RFID (card-based access with per-card usage reports).",
  },
  {
    q: "What do 25, 50 and 100 napkin capacity mean?",
    a: "Capacity is how many napkins the machine holds per fill. A 25-napkin machine suits a single washroom with light use, 50 suits busy washrooms, hostels and wards, and 100 suits high-footfall sites such as large campuses, factories and public restrooms where refilling often is impractical.",
  },
  {
    q: "What is included in the monthly rent?",
    a: "Installation at your site, regular preventive servicing, replacement of worn or faulty parts, breakdown support, over-the-air software updates, and live monitoring with low-stock and fault alerts on the Lyra website. The only thing not included is napkin refills, which are purchased from Lyra.",
  },
  {
    q: "Is there a deposit to rent a sanitary napkin vending machine?",
    a: `Yes. Rent starts from month 1, so at signing you pay a refundable security deposit of ${rupees(RENTAL_DEPOSIT)} per machine plus rent for the first month, 6 months (${signingOption("deposit6").discountPct}% off rent) or 1 year (${signingOption("deposit12").discountPct}% off rent), plus 18% GST. On the 25-napkin plan, deposit + 1 month is ${rupees(signingCharge(p25.prices.rfid, 1, "deposit").total)} per RFID machine and ${rupees(signingCharge(p25.prices.iot, 1, "deposit").total)} per IoT machine, including GST. Bookings of ${RENTAL_ADVANCE_MIN_QTY} or more machines may instead pay ${RENTAL_ADVANCE_MONTHS} months' rent in advance with no deposit.`,
  },
  {
    q: "What is the minimum rental period?",
    a: `Rentals run on a minimum ${RENTAL_MIN_YEARS}-year agreement for use of the machine. Servicing, parts replacement and monitoring are covered for the full term.`,
  },
  {
    q: "Who pays for repairs and spare parts on a rented machine?",
    a: "Lyra does. Regular servicing, breakdown repairs and replacement of parts are covered by the monthly rent for the whole agreement, so there are no surprise repair bills.",
  },
  {
    q: "Can I monitor a rented vending machine?",
    a: "Yes. You keep your own login on the Lyra website to see stock levels, usage and machine status at any time, and you receive regular alerts when stock runs low or the machine reports a fault.",
  },
  {
    q: "Who supplies the napkins for a rented machine?",
    a: "Napkin refills are not included in the rent and are purchased from Lyra: individually wrapped XL (280 mm) and XXL (320 mm) sanitary napkins made to fit every Lyra machine. Low-stock alerts tell you when to reorder.",
  },
  {
    q: "Is it better to rent or buy a sanitary napkin vending machine?",
    a: wifi
      ? `Rent if you want installation, servicing, parts and monitoring handled by Lyra for a fixed monthly cost, or need 50 or 100-napkin capacity. Buy if you prefer to own the machine outright: the Solo WiFi costs ${formatINR(wifi.price)} + GST with a 1-year warranty, while renting it on the ${rupees(p25.prices.iot)} plan totals ${rupees(p25.prices.iot * 12 * RENTAL_MIN_YEARS)} + GST over the ${RENTAL_MIN_YEARS}-year minimum term with service and parts included throughout.`
      : "Rent if you want servicing, parts and monitoring handled by Lyra for a fixed monthly cost; buy if you prefer to own the machine outright.",
  },
  {
    q: "Is GST charged on the monthly rent?",
    a: "Yes. GST at 18% is charged on the rent and shown on a GST invoice, so GST-registered institutions and companies can claim input tax credit.",
  },
  {
    q: "How do I pay the monthly rent?",
    a: `Recharge online at ${SITE.url}${RECHARGE_PATH} with your rental code and registered mobile number, by UPI, card or net banking. Choose Monthly, Quarterly (save ${RECHARGE_PLANS[1].discountPct}% on rent) or Yearly (save ${RECHARGE_PLANS[2].discountPct}% on rent); GST at 18% is added. For example, a yearly recharge on the 25-napkin RFID plan is ${rupees(rechargeCharge(p25.prices.rfid, "yearly").base)} + GST instead of ${rupees(p25.prices.rfid * 12)}, and on the 25-napkin IoT plan ${rupees(rechargeCharge(p25.prices.iot, "yearly").base)} + GST instead of ${rupees(p25.prices.iot * 12)}.`,
  },
  {
    q: "What happens if the rent is not recharged on time?",
    a: `You get email reminders 7 days and 1 day before rent runs out. After the due date the machine keeps working for a ${RENTAL_GRACE_DAYS}-day grace period; if rent is still unpaid, UPI and RFID vending on the machine is paused until it is recharged. Recharges always continue from the last paid date, so overdue months are covered first.`,
  },
  {
    q: "Can I end the rental before 3 years?",
    a: `Yes. Give ${NOTICE_DAYS} days' written notice and pay an early-termination fee of ${EARLY_TERMINATION_MONTHS} months' rent plus GST per machine, for example ${rupees(p25.prices.rfid * EARLY_TERMINATION_MONTHS)} + GST on the 25-napkin RFID plan, along with any rent due. After the ${RENTAL_MIN_YEARS}-year minimum term, either side can end the rental with ${NOTICE_DAYS} days' notice and no fee.`,
  },
  {
    q: "What if a rented machine is damaged or stolen?",
    a: "Normal wear and tear and manufacturing faults are repaired by Lyra at no extra cost. Loss or damage caused by misuse, vandalism, theft, fire, water or faulty site wiring is charged at Lyra's repair or replacement rates, capped at the machine's published list price.",
  },
  {
    q: "Is there a written rental agreement?",
    a: `Yes. Every rental is covered by Lyra's ${AGREEMENT_TITLE}, which you accept online at booking. Your executed copy, completed with your booking details and an electronic acceptance record, is emailed to you as a PDF immediately after payment. You can read the full terms at ${SITE.url}${AGREEMENT_PATH}.`,
  },
  {
    q: "Can I rent machines for several washrooms or sites?",
    a: `Yes. Rent as many machines as you need, mixing capacities and models across washrooms or locations. Set the number of machines in the booking form (up to 50 online), or call ${SITE.phoneDisplay} for larger or multi-site rentals.`,
  },
  {
    q: "How do I start renting a vending machine?",
    a: `Book online on this page: choose a plan, machine and quantity, enter the installation address, and pay the ${rupees(RENTAL_DEPOSIT)} refundable deposit with 1 month's, 6 months' or 1 year's rent (or, for ${RENTAL_ADVANCE_MIN_QTY}+ machines, ${RENTAL_ADVANCE_MONTHS} months' advance rent with no deposit), plus GST, securely by UPI, card or net banking via Razorpay. Your executed ${RENTAL_MIN_YEARS}-year rental agreement is emailed to you as a PDF straight away, and our team calls within one working day to fix the installation date. Prefer to talk first? Request a callback or WhatsApp ${SITE.phoneDisplay}.`,
  },
  {
    q: "Can I pay the rental deposit online?",
    a: `Yes. The signing amount, the ${rupees(RENTAL_DEPOSIT)} refundable deposit with 1 month's, 6 months' or 1 year's rent (or, for ${RENTAL_ADVANCE_MIN_QTY}+ machines, ${RENTAL_ADVANCE_MONTHS} months' advance rent with no deposit), plus 18% GST, can be paid online on this page by UPI, credit or debit card, or net banking through Razorpay. You get an emailed receipt straight away.`,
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
      mainEntity: { "@id": `${URL}#service` },
      datePublished: PUBLISHED,
      dateModified: UPDATED,
      // Lets voice / answer engines read the self-contained summary.
      speakable: { "@type": "SpeakableSpecification", cssSelector: ["#quick-answer", "#key-facts"] },
    },
    {
      "@type": "Service",
      "@id": `${URL}#service`,
      name: "All-inclusive sanitary napkin vending machine rental",
      alternateName: ["Sanitary napkin vending machine on rent", "Sanitary pad vending machine rental", "Napkin vending machine on monthly rent"],
      serviceType: "Sanitary napkin vending machine rental",
      category: "Equipment rental with maintenance",
      slogan: "We look after the machine. You only refill the napkins.",
      description: `${RENTAL_ANSWER} ${RENTAL_TERMS_TEXT}`,
      url: URL,
      provider: { "@id": `${SITE.url}/#organization` },
      areaServed: { "@type": "Country", name: "India" },
      audience: { "@type": "BusinessAudience", audienceType: "Schools, colleges, hospitals, offices, factories and hostels" },
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Vending machine rental plans",
        itemListElement: RENTAL_PLANS.flatMap((p) => RENTAL_TIERS.map((t) => ({ p, t }))).map(({ p, t }) => ({
          "@type": "Offer",
          name: `${p.capacity}-napkin ${t.label} rental plan`,
          description: `${p.name} plan: ${t.machines} sanitary napkin vending machine holding ${p.capacity} napkins per fill. ${RENTAL_TERMS_TEXT}`,
          eligibleDuration: { "@type": "QuantitativeValue", minValue: RENTAL_MIN_YEARS * 12, unitCode: "MON" },
          url: `${URL}?plan=${p.id}`,
          price: p.prices[t.id],
          priceCurrency: "INR",
          availability: "https://schema.org/InStock",
          businessFunction: "http://purl.org/goodrelations/v1#LeaseOut",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price: p.prices[t.id],
            priceCurrency: "INR",
            valueAddedTaxIncluded: false,
            unitCode: "MON",
            unitText: "month",
            referenceQuantity: { "@type": "QuantitativeValue", value: 1, unitCode: "MON" },
          },
          // Reference the product nodes (defined with full offers on /products) instead of
          // declaring bare Product objects here: a Product with no offers/review/rating is
          // flagged invalid by Search Console's product-snippet report.
          itemOffered: models.filter((m) => m.tier === t.id).map((m) => ({
            "@id": `${SITE.url}/products/${m.slug}#product`,
            name: m.product.fullName,
            url: `${SITE.url}/products/${m.slug}`,
          })),
        })),
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
        { "@type": "ListItem", position: 2, name: "Products", item: `${SITE.url}/products` },
        { "@type": "ListItem", position: 3, name: "Rental plans", item: URL },
      ],
    },
    {
      "@type": "FAQPage",
      mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
    },
  ],
};

const STATES = Array.from(new Set(cities.map((c) => c.state))).sort();

const steps = [
  { title: "Pick a plan", body: "Choose 25, 50 or 100-napkin capacity based on how many people use the washroom." },
  { title: "Pick a machine", body: "IoT WiFi, IoT Ethernet or RFID card, depending on your network and how users should pay or access." },
  {
    title: "Book and pay online",
    body: `Pay the ${rupees(RENTAL_DEPOSIT)} refundable deposit with 1, 6 or 12 months' rent (6 and 12 months at a discount), plus GST, by UPI, card or net banking. Your executed ${RENTAL_MIN_YEARS}-year agreement is emailed to you instantly.`,
  },
  { title: "We install and look after it", body: "Lyra installs the machine, services it, replaces parts and gives you a monitoring login. Order napkin refills from Lyra." },
];

const MODEL_ICONS = { "solo-wifi-vending-machine": IconWifi, "solo-ethernet-vending-machine": IconBarChart, "solo-rfid-vending-machine": IconCard } as const;

export default function RentalPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageNavbar />
      <main className="bg-canvas">
        <PageHero
          crumbs={[{ label: "Home", href: "/" }, { label: "Products", href: "/products" }, { label: "Rental plans" }]}
          eyebrow={`New · ${RENTAL_BUNDLE_NAME}`}
          title={
            <>
              Sanitary Napkin Vending Machine <span className="text-gradient">on Rent</span>
            </>
          }
          lead={
            <>
              <p>
                A complete, all-inclusive bundle: Lyra supplies, installs, services, repairs and monitors an IoT WiFi, IoT Ethernet or RFID sanitary napkin
                vending machine, and supplies the napkins. <strong className="text-ink">Your only job is refilling it.</strong> One fixed monthly rent per machine:{" "}
                <strong className="text-ink">RFID {tierPrices("rfid")}</strong>, or <strong className="text-ink">IoT WiFi / Ethernet {tierPrices("iot")}</strong>{" "}
                for 25, 50 or 100 napkins, + GST.
              </p>
            </>
          }
          actions={
            <>
              <Link href="#enquire" className="btn btn-primary h-12 px-6">
                Book online <IconArrowRight className="h-4 w-4" />
              </Link>
              <Link href="#plans" className="btn h-12 border-white/15 bg-white/5 px-6 text-white hover:bg-white/10">
                See the plans
              </Link>
            </>
          }
          points={["Installation, service, repairs and parts included", "Monitoring and low-stock alerts", "You only refill napkins (supplied by Lyra)"]}
          aside={
            <div className="spotlight relative mx-auto w-full max-w-md rounded-[28px] border border-white/10 bg-white/[0.03] p-6 backdrop-blur-sm sm:p-7">
              <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-muted">Monthly rent per machine, ex-GST</p>
              <div className="mt-4 grid grid-cols-[1fr_auto_auto] items-center gap-x-4 px-4 text-[10.5px] font-semibold uppercase tracking-[0.14em] text-muted">
                <span>Capacity</span>
                <span className="w-16 text-right">RFID</span>
                <span className="w-16 text-right">IoT</span>
              </div>
              <ul className="mt-2 space-y-2.5">
                {RENTAL_PLANS.map((p) => (
                  <li key={p.id} className={`grid grid-cols-[1fr_auto_auto] items-center gap-x-4 rounded-2xl border px-4 py-3 ${p.popular ? "border-primary-500/60 bg-primary-500/10" : "border-line"}`}>
                    <span>
                      <span className="block font-display text-[15px] font-semibold text-ink">{p.capacity} napkins</span>
                      <span className="block text-xs text-muted">{p.name} plan</span>
                    </span>
                    <span className="w-16 text-right font-display text-lg font-semibold text-ink tabular">{rupees(p.prices.rfid)}</span>
                    <span className="w-16 text-right font-display text-lg font-semibold text-ink tabular">{rupees(p.prices.iot)}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-2 px-4 text-[11px] text-muted">RFID: Solo RFID · IoT: Solo WiFi or Solo Ethernet</p>
              <div className="mt-5 flex items-end justify-center gap-2">
                {models.map((m) => (
                  <span key={m.slug} className="relative h-28 w-20">
                    <Image src={m.product.image} alt={`${m.product.fullName} on rent`} fill sizes="80px" priority className="product-shot object-contain" />
                  </span>
                ))}
              </div>
            </div>
          }
        />

        <Section
          id="bundle"
          kicker={RENTAL_BUNDLE_NAME}
          title="We look after the machine. You only refill the napkins."
          lead="Renting from Lyra is one complete bundle: the machine, installation, servicing, repairs, parts, monitoring and napkin supply, for one monthly rent."
        >
          <RentalBundle />
        </Section>

        <Section
          id="plans"
          tone="subtle"
          kicker="Rental plans"
          title="Three plans, priced by capacity"
          lead="Every plan is the same all-inclusive bundle with your choice of an IoT WiFi, IoT Ethernet or RFID machine. Pick the capacity that matches your daily footfall."
        >
          <RentalPlanCards planHref={(p) => `?plan=${p.id}#enquire`} />
          <p className="mt-6 text-sm text-muted">
            Prices are per machine per month, ex-GST. GST at 18% is added on the invoice. Updated October 2026.
          </p>
        </Section>

        <RentalSummary updated="October 2026" />

        <Section
          id="included"
          tone="subtle"
          kicker="Included in the rent"
          title="What the all-inclusive rent covers"
          lead="The monthly rent covers the machine and its upkeep for the full agreement, so you never pay separately for a service visit or a spare part. Napkins are the only thing you buy, from Lyra."
        >
          <RentalIncluded />
        </Section>

        <Section
          id="terms"
          kicker="Rental terms"
          title="Simple, upfront terms"
          lead={`Every rental is covered by Lyra's ${AGREEMENT_TITLE} (${AGREEMENT_VERSION}), accepted online at booking. Your executed copy, with your booking details, is emailed to you as a PDF after payment.`}
        >
          <div className="mb-8 flex flex-wrap gap-3">
            <Link href={AGREEMENT_PATH} className="btn btn-primary h-11 px-5">
              Read the full rental agreement <IconArrowRight className="h-4 w-4" />
            </Link>
            <a href="/api/rental/agreement" target="_blank" rel="noopener" className="btn btn-secondary h-11 px-5">
              <IconDownload className="h-4 w-4" /> Specimen PDF
            </a>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-[22px] border border-line bg-surface p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Agreement</p>
              <p className="mt-3 font-display text-3xl font-semibold text-ink">{RENTAL_MIN_YEARS} years</p>
              <p className="mt-2 text-sm leading-relaxed text-body">
                Minimum agreement for use of the machine. Servicing, parts replacement and monitoring are covered for the whole term.
              </p>
            </div>
            <div className="rounded-[22px] border border-primary-500/40 bg-brand-soft p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">Pay at signing (choose one)</p>
              <p className="mt-3 font-display text-3xl font-semibold text-ink tabular">{rupees(RENTAL_DEPOSIT)} deposit</p>
              <p className="text-sm font-medium text-ink">refundable, plus your first rent period, + GST</p>
              <ul className="mt-3 space-y-2 text-sm text-body">
                {DEPOSIT_OPTIONS.map((o) => (
                  <li key={o.id} className="flex items-baseline justify-between gap-3 border-t border-line pt-2">
                    <span className="font-semibold text-ink">
                      + {o.short}
                      {o.discountPct > 0 && <span className="ml-1.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">−{o.discountPct}%</span>}
                    </span>
                    <span className="text-right text-xs tabular">
                      RFID from {rupees(signingCharge(p25.prices.rfid, 1, o.id).total)}
                      <br />
                      IoT from {rupees(signingCharge(p25.prices.iot, 1, o.id).total)}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 border-t border-line pt-3 text-xs leading-relaxed text-muted">
                Per machine, incl. GST (25-napkin plan). Rent starts from month 1; after that, recharge monthly, quarterly or yearly. Booking{" "}
                {RENTAL_ADVANCE_MIN_QTY}+ machines? Pay {RENTAL_ADVANCE_MONTHS} months&apos; rent in advance with no deposit instead.
              </p>
            </div>
            <div className="rounded-[22px] border border-line bg-surface p-6">
              <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">Napkin refills</p>
              <p className="mt-3 font-display text-3xl font-semibold text-ink">From Lyra</p>
              <p className="mt-2 text-sm leading-relaxed text-body">
                Refills are not included in the rent and are purchased from Lyra:{" "}
                <Link href="/products/xl-sanitary-napkin" className="font-medium text-brand hover:underline">XL 280 mm</Link> and{" "}
                <Link href="/products/xxl-sanitary-napkin" className="font-medium text-brand hover:underline">XXL 320 mm</Link> napkins made for Lyra machines.{" "}
                <Link href="#napkin-quality" className="font-medium text-brand hover:underline">See napkin quality</Link>.
              </p>
            </div>
          </div>

          {/* Recharge plans */}
          <div id="recharge-plans" className="mt-14 scroll-mt-36">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-ink">Recharge plans: pay rent your way</h3>
                <p className="mt-2 max-w-2xl text-[15px] leading-relaxed text-body">
                  After your first payment, recharge rent online with your rental code. Pay longer in advance and save on rent.
                </p>
              </div>
              <Link href={RECHARGE_PATH} className="btn btn-secondary h-11">
                Recharge rent <IconArrowRight className="h-4 w-4" />
              </Link>
            </div>
            <p className="table-hint">Swipe sideways to see every column →</p>
            <div className="table-scroll mt-6 overflow-x-auto rounded-[22px] border border-line bg-surface">
              <table className="w-full min-w-[560px] text-left text-sm">
                <thead className="bg-subtle">
                  <tr>
                    <th scope="col" className="px-5 py-3.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Plan</th>
                    {RENTAL_PLANS.map((p) => (
                      <th key={p.id} scope="col" className="px-5 py-3.5 text-right text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                        {p.capacity} napkins
                      </th>
                    ))}
                  </tr>
                </thead>
                {RENTAL_TIERS.map((t) => (
                <tbody key={t.id} className="divide-y divide-line border-t border-line text-body">
                  <tr className="bg-subtle/60">
                    <th scope="colgroup" colSpan={RENTAL_PLANS.length + 1} className="px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">
                      {t.label} · {t.machines}
                    </th>
                  </tr>
                  {RECHARGE_PLANS.map((r) => (
                    <tr key={r.id}>
                      <th scope="row" className="px-5 py-4 font-semibold text-ink">
                        {r.label}
                        {r.discountPct > 0 && (
                          <span className="ml-2 rounded-full bg-emerald-500/15 px-2 py-0.5 text-[11px] font-bold text-emerald-700 dark:text-emerald-300">SAVE {r.discountPct}%</span>
                        )}
                        <span className="block text-xs font-normal text-muted">{r.months === 1 ? "1 month" : `${r.months} months`}</span>
                      </th>
                      {RENTAL_PLANS.map((p) => {
                        const c = rechargeCharge(p.prices[t.id], r.id);
                        return (
                          <td key={p.id} className="px-5 py-4 text-right">
                            <span className="font-display text-base font-semibold text-ink tabular">{rupees(c.base)}</span>
                            <span className="block text-xs text-muted">+ GST · {rupees(c.total)}</span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
                ))}
              </table>
            </div>
            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted">
              Prices per machine. Reminders are emailed 7 days and 1 day before rent runs out. The machine keeps working for a {RENTAL_GRACE_DAYS}-day grace period
              after the due date; after that, UPI and RFID vending is paused until rent is recharged. Recharges always continue from the last paid date.
            </p>
          </div>
        </Section>

        <Section tone="subtle" kicker="Machines on rent" title="Choose your machine" lead="Every rented machine comes with a monitoring login on the Lyra website, with stock, usage and status at a glance.">
          <div className="grid gap-4 md:grid-cols-3">
            {models.map((m) => {
              const Icon = MODEL_ICONS[m.slug];
              return (
                <article key={m.slug} className="spotlight group flex flex-col overflow-hidden rounded-[24px] border border-line bg-surface">
                  <Link href={`/products/${m.slug}`} className="relative block aspect-[4/3] bg-subtle" tabIndex={-1} aria-hidden>
                    <Image src={m.product.image} alt="" fill sizes="(max-width: 768px) 90vw, 400px" className="product-shot object-contain p-8 transition-transform duration-700 group-hover:-translate-y-1.5" />
                    <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-line bg-surface/90 px-2.5 py-1 text-[11px] font-semibold uppercase tracking-wider text-ink backdrop-blur">
                      <Icon className="h-3.5 w-3.5 text-brand" /> {m.tech}
                    </span>
                  </Link>
                  <div className="flex flex-1 flex-col p-6">
                    <h3 className="font-display text-xl font-semibold text-ink">
                      <Link href={`/products/${m.slug}`} className="hover:text-brand">
                        {m.product.fullName}
                      </Link>
                    </h3>
                    <p className="mt-2 text-[14.5px] leading-relaxed text-body">{m.summary}</p>
                    <ul className="mt-4 space-y-2 border-t border-line pt-4">
                      {m.product.features.slice(0, 3).map((f) => (
                        <li key={f} className="flex items-start gap-2.5 text-[13.5px] leading-snug text-body">
                          <IconCheck className="mt-0.5 h-4 w-4 flex-none text-brand" strokeWidth={2.2} />
                          {f}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-auto flex items-baseline justify-between gap-3 pt-6 text-sm">
                      <span className="text-muted">
                        Rent from <strong className="font-display text-lg text-ink">{rupees(p25.prices[m.tier])}</strong>/mo
                      </span>
                      <span className="text-muted">or buy {formatINR(m.product.price)}</span>
                    </p>
                  </div>
                </article>
              );
            })}
          </div>
        </Section>

        <NapkinQuality title="The napkins we supply with your rental" />

        <Section kicker="Rent or buy" title="Renting vs buying a vending machine">
          <p className="table-hint">Swipe sideways to see every column →</p>
          <div className="table-scroll overflow-x-auto rounded-[24px] border border-line bg-surface">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="bg-subtle">
                <tr>
                  <th scope="col" className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted"><span className="sr-only">Factor</span></th>
                  <th scope="col" className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-brand">Rent</th>
                  <th scope="col" className="px-5 py-4 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Buy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-line text-body">
                {[
                  [
                    "Upfront cost",
                    `${rupees(RENTAL_DEPOSIT)} refundable deposit + 1, 6 or 12 months' rent (plus GST); ${RENTAL_ADVANCE_MIN_QTY}+ machines may pay ${RENTAL_ADVANCE_MONTHS} months in advance instead`,
                    models.length
                      ? `${formatINR(Math.min(...models.map((m) => m.product.price)))} to ${formatINR(Math.max(...models.map((m) => m.product.price)))} + GST for these models`
                      : "Full machine price",
                  ],
                  ["Monthly cost", `RFID ${tierPrices("rfid")}; IoT WiFi / Ethernet ${tierPrices("iot")} (25 / 50 / 100 napkins), + GST`, "None after purchase"],
                  ["Installation", "Included", "On-site in South India; guided set-up elsewhere"],
                  ["Servicing and parts", "Included for the whole agreement", "1-year manufacturer warranty"],
                  ["Monitoring and alerts", "Included, on the Lyra website", "Cloud dashboard on IoT and RFID models"],
                  ["Capacity options", "25, 50 or 100 napkins per fill", "25 napkins per fill (35 on Solo Wave)"],
                  ["Commitment", `${RENTAL_MIN_YEARS}-year minimum agreement; napkins from Lyra`, "None; you own the machine"],
                  ["Best for", "Fixed monthly budgets with upkeep handled by Lyra", "Outright ownership and one-time grants or CSR funds"],
                ].map(([k, rent, buy]) => (
                  <tr key={k}>
                    <th scope="row" className="px-5 py-4 font-semibold text-ink">{k}</th>
                    <td className="px-5 py-4">{rent}</td>
                    <td className="px-5 py-4">{buy}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {wifi && (
            <p className="mt-6 max-w-3xl text-[15px] leading-relaxed text-body">
              <strong className="text-ink">Quick maths:</strong> buying a Solo WiFi costs {formatINR(wifi.price)} + GST, about {breakEven} months of its{" "}
              {rupees(p25.prices.iot)} 25-napkin rental plan, with a 1-year warranty. Renting costs more over time, but servicing, parts and monitoring stay covered for the full{" "}
              {RENTAL_MIN_YEARS}-year agreement, and only renting offers 50 and 100-napkin capacity. See the{" "}
              <Link href="/sanitary-napkin-vending-machine-price-india" className="font-medium text-brand hover:underline">
                full purchase price list
              </Link>
              .
            </p>
          )}
        </Section>

        <Section tone="subtle" kicker="How renting works" title="From enquiry to installed machine">
          <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} className="spotlight rounded-[22px] border border-line bg-surface p-6">
                <span className="font-display text-sm font-semibold text-brand">0{i + 1}</span>
                <h3 className="mt-3 font-display text-lg font-semibold text-ink">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{s.body}</p>
              </li>
            ))}
          </ol>
          <p className="mt-8 max-w-4xl text-[15px] leading-relaxed text-body">
            Renting works for{" "}
            <Link href="/solutions/schools-colleges" className="font-medium text-brand hover:underline">schools and colleges</Link>,{" "}
            <Link href="/solutions/hospitals" className="font-medium text-brand hover:underline">hospitals</Link>,{" "}
            <Link href="/solutions/offices" className="font-medium text-brand hover:underline">offices and factories</Link> and{" "}
            <Link href="/solutions/womens-hostels-colleges" className="font-medium text-brand hover:underline">women&apos;s hostels</Link>. Pair a rented machine with a{" "}
            <Link href="/products/sanitary-napkin-incinerators" className="font-medium text-brand hover:underline">sanitary napkin incinerator</Link> for compliant disposal.
          </p>
        </Section>

        <Section
          id="enquire"
          kicker="Book online"
          title="Book your rental machine"
          lead="Choose a plan, machine and quantity, add the installation address, and pay the deposit with 1, 6 or 12 months' rent, securely online."
        >
          <Suspense fallback={<div className="h-[760px] rounded-[24px] border border-line bg-surface" />}>
            <RentalCheckout states={STATES} />
          </Suspense>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-2 text-sm text-muted">
            <span className="inline-flex items-center gap-2"><IconLock className="h-4 w-4 text-brand" /> Secure payment via Razorpay</span>
            <span className="inline-flex items-center gap-2"><IconReceipt className="h-4 w-4 text-brand" /> Service, parts and monitoring included</span>
            <span className="inline-flex items-center gap-2">
              <IconCheck className="h-4 w-4 text-brand" /> Made by Lyra in Chennai, 200+ institutions served
            </span>
          </div>
        </Section>

        <Section
          tone="subtle"
          kicker="FAQ"
          title="Rental FAQs"
          lead={
            <>
              New to renting? Read the{" "}
              <Link href="/blog/sanitary-napkin-vending-machine-rental-guide" className="font-medium text-brand hover:underline">
                complete guide to renting a sanitary napkin vending machine
              </Link>
              .
            </>
          }
          narrow
        >
          <FaqList items={faqs} />
        </Section>

        <CtaBand
          title="Rather own the machine?"
          body="Every Lyra vending machine is also for sale at published prices, with checkout online and pan-India dispatch."
          primary={{ href: "/products/sanitary-napkin-vending-machines", label: "Shop vending machines" }}
        />
      </main>
      <PageFooter />
    </>
  );
}
