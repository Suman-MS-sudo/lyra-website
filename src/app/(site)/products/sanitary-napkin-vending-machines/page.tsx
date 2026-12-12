import type { Metadata } from "next";
import { RentalBand } from "@/components/rental/RentalCallout";
import Link from "next/link";
import PageNavbar from "@/components/PageNavbar";
import PageFooter from "@/components/PageFooter";
import PageHero from "@/components/page/PageHero";
import Section from "@/components/page/Section";
import CategoryProductCard from "@/components/page/CategoryProductCard";
import CabinetPriceTable from "@/components/page/CabinetPriceTable";
import { CtaBand } from "@/components/page/Blocks";
import { IconCheck } from "@/components/store/icons";
import { vendingMachines, allVendingMachines, cabinetFamilies, SITE, formatINR } from "@/lib/data";
import { offerPolicies } from "@/lib/offer-schema";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { pageAlternates } from "@/i18n/locales";

export const metadata: Metadata = {
  title: { absolute: `Napkin (Pad) Vending Machines: ${allVendingMachines.length} Models & Prices | Lyra` },
  description:
    `${allVendingMachines.length} sanitary napkin vending machines from ₹12,000 in Solo, Duo and Quad cabinets (25, 50, 100 napkins): push-button, coin, RFID, UPI, IoT.`,
  keywords: [
    "sanitary napkin vending machine india",
    "napkin vending machine price india",
    "coin operated napkin vending machine india",
    "upi qr napkin vending machine india",
    "wifi iot napkin vending machine india",
    "rfid napkin vending machine india",
    "push button napkin vending machine india",
    "vending machine manufacturer chennai india",
    "sanitary napkin machine for schools hospitals offices",
    "best napkin vending machine india",
    "sanitary pad vending machine price india",
    "pad vending machine for schools india",
    "50 napkin vending machine",
    "100 napkin vending machine",
    "large capacity sanitary napkin vending machine",
  ],
  alternates: pageAlternates("category", "en"),
  openGraph: {
    title: "Sanitary Napkin Vending Machines — All Models India | Lyra Enterprises",
    description: `Compare ${allVendingMachines.length} models in Solo, Duo and Quad cabinets (25, 50 or 100 napkins): push-button, coin, RFID, UPI QR, WiFi, Ethernet. From ₹12,000.`,
    url: `${SITE.url}/products/sanitary-napkin-vending-machines`,
    images: [{ url: `${SITE.url}/images/og-image.jpg`, width: 1200, height: 630, alt: "Lyra Enterprises" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanitary Napkin Vending Machines — All Models India | Lyra Enterprises",
    description: `Compare ${allVendingMachines.length} models in Solo, Duo and Quad cabinets (25, 50 or 100 napkins): push-button, coin, RFID, UPI QR, WiFi, Ethernet. From ₹12,000.`,
    images: [`${SITE.url}/images/og-image.jpg`],
  },
};

const PAGE_URL = `${SITE.url}/products/sanitary-napkin-vending-machines`;
const priceValidUntil = `${new Date().getFullYear() + 1}-12-31`;

const schema = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Sanitary Napkin Vending Machines — Lyra Enterprises",
  url: PAGE_URL,
  numberOfItems: allVendingMachines.length,
  itemListElement: allVendingMachines.map((p, i) => ({
    "@type": "ListItem",
    position: i + 1,
    item: {
      "@type": "Product",
      "@id": `${SITE.url}/products/${p.slug}#product`,
      name: p.fullName,
      sku: p.code,
      mpn: p.code,
      description: p.description,
      image: [`${SITE.url}${p.image}`],
      ...(p.capacity ? { size: `${p.capacity} napkins`, inProductGroupWithID: p.family } : {}),
      url: `${SITE.url}/products/${p.slug}`,
      brand: { "@type": "Brand", name: "Lyra Enterprises" },
      manufacturer: { "@type": "Organization", name: "Lyra Enterprises", url: SITE.url },
      offers: {
        "@type": "Offer",
        url: `${SITE.url}/products/${p.slug}`,
        priceCurrency: "INR",
        price: p.price,
        priceValidUntil,
        ...offerPolicies,
        availability: "https://schema.org/InStock",
        itemCondition: "https://schema.org/NewCondition",
        seller: { "@type": "Organization", name: "Lyra Enterprises" },
      },
    },
  })),
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Products", item: `${SITE.url}/products` },
    { "@type": "ListItem", position: 3, name: "Vending Machines", item: PAGE_URL },
  ],
};

const comparisonRows: { label: string; key: "payment" | "connectivity" | "cloudReports" | "iotMonitoring" }[] = [
  { label: "Payment", key: "payment" },
  { label: "Connectivity", key: "connectivity" },
  { label: "Cloud Reports", key: "cloudReports" },
  { label: "IoT Monitoring", key: "iotMonitoring" },
];

export default function VendingMachinesPage() {
  const picks = vendingMachines.filter((p) => p.popular || p.slug === "push-button-vending-machine");
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageNavbar />
      <main className="bg-canvas">
        <PageHero
          topBar={<LanguageSwitcher page="category" current="en" />}
          crumbs={[
            { label: "Home", href: "/" },
            { label: "Products", href: "/products" },
            { label: "Vending Machines" },
          ]}
          eyebrow="Category"
          title={<>Sanitary Napkin <span className="text-gradient">Vending Machines</span></>}
          lead={
            <p>
              {allVendingMachines.length} models in three cabinet sizes: Solo (25 napkins), Duo (50) and Quad (100). Choose from ₹12,000 push-button dispensers to touchless wave-sensor units and IoT-enabled smart machines with UPI payments and cloud analytics. Manufactured in Chennai, delivered across India. Prices exclude 18% GST; delivery is charged extra by location.
            </p>
          }
          points={["1-Year Warranty", "Pan-India Delivery", "Free Installation Support"]}
          actions={
            <>
              <Link href="#models" className="btn btn-primary h-12 px-6">Browse {allVendingMachines.length} models</Link>
              <Link href="/compare-sanitary-napkin-vending-machines" className="btn btn-secondary h-12 px-6">Compare side by side</Link>
            </>
          }
          images={picks.map((p) => ({ src: p.image, alt: p.fullName }))}
        />

        <section id="models" className="scroll-mt-36 bg-canvas py-14 sm:py-20">
          <div className="lyra-container grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {vendingMachines.map((p) => (
              <CategoryProductCard key={p.slug} p={p} />
            ))}
          </div>
        </section>

        <Section
          id="cabinet-sizes"
          tone="subtle"
          kicker="Cabinet sizes"
          title="Solo, Duo and Quad: 25, 50 or 100 napkins per fill"
          action={{ href: "/blog/solo-vs-duo-vs-quad-napkin-vending-machine", label: "Which size do I need?" }}
        >
          <p className="max-w-3xl text-[15px] leading-relaxed text-body">
            Every model above is the <strong>Solo</strong> cabinet: 1 dispensing motor, 25 napkins per fill. {cabinetFamilies.length} of them are also built as a{" "}
            <strong>Duo</strong> (2 motors, 50 napkins) and a <strong>Quad</strong> (4 motors, 100 napkins), with the same payment options and a taller cabinet. Bigger
            cabinets mean fewer refills in busy washrooms: a Quad runs about four times as long between refills as a Solo.
          </p>
          <CabinetPriceTable className="mt-6" />
        </Section>

        <Section tone="subtle" kicker="Compare" title="Quick Comparison" action={{ href: "/compare-sanitary-napkin-vending-machines", label: "Full comparison" }}>
          <p className="table-hint">Swipe sideways to compare every model →</p>
          <div className="table-scroll overflow-x-auto rounded-[20px] border border-line bg-surface">
            <table className="w-full min-w-[860px] text-sm">
              <thead className="bg-subtle">
                <tr>
                  <th className="sticky left-0 bg-subtle px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Feature</th>
                  {vendingMachines.map((p) => (
                    <th key={p.slug} className="px-4 py-4 text-center font-display text-[13px] font-semibold text-ink">
                      <Link href={`/products/${p.slug}`} className="hover:text-brand">{p.name}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {comparisonRows.map((row) => (
                  <tr key={row.label}>
                    <td className="sticky left-0 bg-surface px-5 py-3.5 font-medium text-ink">{row.label}</td>
                    {vendingMachines.map((p) => {
                      const val = p.compare ? p.compare[row.key] : "—";
                      return (
                        <td key={p.slug} className="px-4 py-3.5 text-center text-body">
                          {val === "Yes" ? (
                            <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-700" role="img" aria-label="Yes"><IconCheck className="h-3.5 w-3.5" strokeWidth={2.4} /></span>
                          ) : val === "No" ? (
                            <span className="text-muted" role="img" aria-label="No">—</span>
                          ) : (
                            val
                          )}
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-6 text-sm leading-relaxed text-body">
            Buying guides:{" "}
            <Link href="/blog/manual-vs-automatic-napkin-vending-machine" className="font-medium text-brand hover:underline">manual vs automatic napkin vending machines</Link>,{" "}
            <Link href="/blog/upi-vs-coin-vending-machine" className="font-medium text-brand hover:underline">UPI vs coin vending machines</Link>{" "}
            and the{" "}
            <Link href="/products/vending-incinerator-bundle" className="font-medium text-brand hover:underline">vending machine and incinerator bundle</Link>. Every model is made in Chennai by{" "}
            <Link href="/about" className="font-medium text-brand hover:underline">Lyra Enterprises, the manufacturer</Link>.
          </p>
        </Section>

        {/* Tamil explainer for Tamil-language searches (நாப்கின் வெண்டிங் மெஷின்). */}
        <section id="tamil" lang="ta" className="scroll-mt-36 bg-canvas py-14 sm:py-20">
          <div className="lyra-container max-w-4xl">
            <p className="kicker">தமிழில்</p>
            <h2 className="mt-3 text-[1.85rem] font-semibold leading-[1.2] tracking-tight text-ink sm:text-4xl">நாப்கின் வெண்டிங் மெஷின் என்றால் என்ன?</h2>
            <div className="mt-6 space-y-4 text-[16px] leading-[1.8] text-body">
              <p>
                நாப்கின் வெண்டிங் மெஷின் என்பது சானிட்டரி நாப்கின்களைத் தானாக வழங்கும் ஒரு இயந்திரம். பள்ளி, கல்லூரி, மருத்துவமனை, அலுவலகம், விடுதி
                ஆகியவற்றின் கழிப்பறைகளில் இதைச் சுவரில் பொருத்தலாம். பட்டனை அழுத்தியோ, நாணயம் போட்டோ, UPI QR குறியீட்டை ஸ்கேன் செய்தோ, RFID அட்டையைத்
                தொட்டோ ஒரு நாப்கினை உடனே பெறலாம்.
              </p>
              <h3 className="font-display text-lg font-semibold text-ink">நாப்கின் வெண்டிங் மெஷின் விலை எவ்வளவு?</h3>
              <p>
                Lyra Enterprises சென்னையில் Solo (25 நாப்கின்), Duo (50) மற்றும் Quad (100) என மூன்று அளவுகளில் {allVendingMachines.length} மாடல்களைத் தயாரிக்கிறது. விலை{" "}
                {formatINR(Math.min(...allVendingMachines.map((p) => p.price)))} முதல் {formatINR(Math.max(...allVendingMachines.map((p) => p.price)))} வரை (18% GST தனி). இந்தியா முழுவதும் டெலிவரி உண்டு; டெலிவரி கட்டணம் இடத்தைப் பொறுத்து தனியாகச் செலுத்த வேண்டும். ஒவ்வொரு மெஷினுக்கும் 1 ஆண்டு
                வாரண்டி உண்டு.
              </p>
              <p>
                <Link href="/sanitary-napkin-vending-machine-price-india" className="font-medium text-brand hover:underline">முழு விலைப் பட்டியலைப் பாருங்கள்</Link>{" "}
                அல்லது <a href={`tel:${SITE.phone.replace(/-/g, "")}`} className="font-medium text-brand hover:underline">{SITE.phoneDisplay}</a> என்ற எண்ணில் அழையுங்கள்.
              </p>
            </div>
          </div>
        </section>

        <RentalBand />
        <CtaBand
          title="Not sure which model to choose?"
          body="Tell us your facility type and budget — our team will recommend the right machine within 30 minutes."
          primary={{ href: "https://wa.me/918122378860?text=Hi%21%20I%27m%20interested%20in%20a%20Lyra%20vending%20machine.%20Please%20help%20me%20choose%20the%20right%20model.", label: "WhatsApp Us" }}
        />
      </main>
      <PageFooter />
    </>
  );
}
