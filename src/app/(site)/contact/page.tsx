import type { Metadata } from "next";
import Link from "next/link";
import StaticInfoPage from "@/components/StaticInfoPage";
import Contact from "@/components/Contact";
import ObfuscatedEmail from "@/components/ObfuscatedEmail";
import OurLocations from "@/components/OurLocations";
import { SITE, SOCIAL_PROFILES } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Contact Us | Lyra Enterprises" },
  description:
    "Contact Lyra Enterprises for quotes, product enquiries and installation help. Napkin vending machine & incinerator maker in Chennai and West Bengal.",
  alternates: { canonical: `${SITE.url}/contact` },
  openGraph: {
    title: "Contact Us | Lyra Enterprises",
    description:
      "Contact Lyra Enterprises for product enquiries, quotes, installation assistance and shipping questions. Chennai manufacturer, pan-India delivery.",
    url: `${SITE.url}/contact`,
    images: [{ url: `${SITE.url}/images/og-image.jpg`, width: 1200, height: 630, alt: "Lyra Enterprises" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Contact Us | Lyra Enterprises",
    description:
      "Contact Lyra Enterprises for product enquiries, quotes, installation assistance and shipping questions. Chennai manufacturer, pan-India delivery.",
    images: [`${SITE.url}/images/og-image.jpg`],
  },
};

const contactPageSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  "@id": `${SITE.url}/contact#webpage`,
  url: `${SITE.url}/contact`,
  name: "Contact Lyra Enterprises",
  isPartOf: { "@id": `${SITE.url}/#website` },
  about: { "@id": `${SITE.url}/#organization` },
  mainEntity: {
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: "Lyra Enterprises",
    url: SITE.url,
    email: "sales@lyraenterprise.co.in",
    telephone: "+91-8122378860",
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-8122378860",
        email: "sales@lyraenterprise.co.in",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Tamil", "Hindi"],
        hoursAvailable: {
          "@type": "OpeningHoursSpecification",
          dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"],
          opens: "09:30",
          closes: "18:30",
        },
      },
      {
        "@type": "ContactPoint",
        telephone: "+91-7010857506",
        contactType: "sales",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi", "Bengali"],
      },
    ],
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Contact Us", item: `${SITE.url}/contact` },
  ],
};

export default function ContactPage() {
  return (
    <>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(contactPageSchema) }} />
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
    <StaticInfoPage
      title="Contact Us"
      description="Use this page for product enquiries, quote requests, shipping updates, invoice requests, cancellation requests and general assistance."
      crumbs={[{ label: "Home", href: "/" }, { label: "Contact Us" }]}
      before={<Contact />}
    >
      <h2>Business Details</h2>
      <ul>
        <li><strong>Business Name:</strong> Lyra Enterprises</li>
        <li><strong>Email:</strong> <ObfuscatedEmail /></li>
        <li><strong>Website:</strong> https://lyraenterprise.co.in</li>
        <li><strong>IndiaMART:</strong> <Link href={SITE.social.indiamart} target="_blank" rel="noopener noreferrer">lyraenterprises-chennai on IndiaMART</Link> (GST verified, TrustSEAL supplier)</li>
        <li><strong>Justdial:</strong> <Link href={SITE.social.justdial} target="_blank" rel="noopener noreferrer">Lyra Enterprises on Justdial</Link> (Ambattur, Chennai)</li>
      </ul>

      <h2>Follow Lyra Enterprises</h2>
      <p>Product demos, installation videos and updates from our Chennai factory:</p>
      <ul>
        {SOCIAL_PROFILES.filter((s) => !["indiamart", "justdial"].includes(s.key)).map((s) => (
          <li key={s.key}>
            <strong>{s.label}:</strong>{" "}
            <Link href={SITE.social[s.key]} target="_blank" rel="noopener noreferrer me">{s.handle}</Link>
          </li>
        ))}
      </ul>

      <h2>Our Locations</h2>
      <div className="not-prose"><OurLocations /></div>
      <p className="text-sm text-gray-500 mt-4">
        South India office serves Tamil Nadu, Kerala, Karnataka, Andhra Pradesh, Telangana and surrounding regions.
        North India office handles North India operations and enquiries. The Somangalam facility is our production
        site — for orders, quotes and support, please use the office contacts above.
      </p>

      <h2>Support Hours</h2>
      <p>Monday to Saturday, 9:30 AM to 6:30 PM IST.</p>

      <h2>Enquiry and Order Support</h2>
      <p>For pricing enquiries, order confirmation, invoice details, dispatch timelines, shipping coordination or order amendments, contact us through any of the channels below.</p>
      <ul>
        <li><Link href="tel:+918122378860">Call +91-81223 78860</Link></li>
        <li><ObfuscatedEmail>Email us</ObfuscatedEmail></li>
        <li><Link href={SITE.whatsapp} target="_blank" rel="noopener noreferrer">WhatsApp Support</Link></li>
      </ul>

      <h2>Escalation</h2>
      <p>If your request concerns refund processing, cancellation, payment disputes or delivery issues, mention your order ID, payment ID and contact number so the team can resolve it faster.</p>
    </StaticInfoPage>
    </>
  );
}