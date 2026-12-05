import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageNavbar from "@/components/PageNavbar";
import PageFooter from "@/components/PageFooter";
import ArticleAside from "@/components/page/ArticleAside";
import Breadcrumb from "@/components/Breadcrumb";
import BlogFaq, { type Faq } from "@/components/BlogFaq";
import { SITE, postModified } from "@/lib/data";

export const metadata: Metadata = {
  title: { absolute: "Napkin Incinerator vs Bio Bin — Which Is Better for India?" },
  description:
    "Sanitary napkin incinerators vs bio bins for Indian institutions: health risks, legal compliance and cost. Guide by Lyra Enterprises, Chennai.",
  keywords: [
    "napkin incinerator vs bio bin india",
    "best sanitary waste disposal india",
    "incinerator or bin for napkins",
    "menstrual waste disposal school india",
    "CPCB napkin disposal india",
  ],
  alternates: { canonical: `${SITE.url}/blog/napkin-incinerator-vs-sanitary-bin` },
  openGraph: {
    title: "Sanitary Napkin Incinerator vs Bio Bin — Which is Better for India?",
    description: "Bio bins create infection risk and require manual disposal. Incinerators eliminate waste completely. See the full comparison.",
    url: `${SITE.url}/blog/napkin-incinerator-vs-sanitary-bin`,
    images: [{ url: `${SITE.url}/images/og-image.jpg`, width: 1200, height: 630, alt: "Lyra Enterprises" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sanitary Napkin Incinerator vs Bio Bin — Which is Better for India?",
    description: "Bio bins create infection risk and require manual disposal. Incinerators eliminate waste completely. See the full comparison.",
    images: [`${SITE.url}/images/og-image.jpg`],
  },
};

const articleSchema = {
  "@context": "https://schema.org",
  "@type": "Article",
  headline: "Sanitary Napkin Incinerator vs Bio Bin — Which is Better for India?",
  description: "Bio bins create infection risk and require manual disposal. Incinerators eliminate waste completely.",
  author: { "@type": "Organization", name: "Lyra Enterprises" },
  publisher: {
    "@type": "Organization",
    name: "Lyra Enterprises",
    url: SITE.url,
    logo: { "@type": "ImageObject", url: `${SITE.url}/images/logo.png`, width: 442, height: 454 },
  },
  datePublished: "2026-02-05",
  dateModified: postModified("napkin-incinerator-vs-sanitary-bin"),
  image: [`${SITE.url}/images/og-image.jpg`],
  mainEntityOfPage: { "@type": "WebPage", "@id": `${SITE.url}/blog/napkin-incinerator-vs-sanitary-bin` },
  url: `${SITE.url}/blog/napkin-incinerator-vs-sanitary-bin`,
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
    { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE.url}/blog` },
    { "@type": "ListItem", position: 3, name: "Incinerator vs Bio Bin", item: `${SITE.url}/blog/napkin-incinerator-vs-sanitary-bin` },
  ],
};

const incineratorImages = [
  { slug: "lyra-micro-incinerator", name: "Lyra Micro", image: "/images/products/lyra-micro.png" },
  { slug: "lyra-mini-incinerator", name: "Lyra Mini", image: "/images/products/lyra-mini.png" },
  { slug: "lyra-maxi-incinerator", name: "Lyra Maxi", image: "/images/products/lyra-maxi.png" },
];

const faqs: Faq[] = [
  {
    q: "Is a sanitary napkin incinerator better than a sanitary bin?",
    a: "For any facility with more than about 10 women users a day, yes. An incinerator burns used napkins inside the unit, so no one handles the waste, there is no odour, and only sterile ash remains. A bin needs daily manual emptying and its contents still need compliant disposal.",
  },
  {
    q: "What happens to the ash from a napkin incinerator?",
    a: "Complete combustion leaves a small amount of sterile ash that can be disposed of with ordinary municipal solid waste.",
  },
  {
    q: "Which Lyra incinerator size do I need?",
    a: "Lyra Micro handles 1–5 napkins per 30-minute cycle (up to 80 per 8-hour day) and suits small schools, clinics and offices. Lyra Mini handles 5–15 per cycle (up to 240 per day) for colleges and medium offices. Lyra Maxi handles 25–50 per cycle for hospitals and large campuses.",
  },
  {
    q: "How much does a sanitary napkin incinerator cost?",
    a: "Lyra incinerators cost ₹13,000 (Micro), ₹16,000 (Mini) and ₹40,000 (Maxi), ex-GST, plus delivery charged by location. The only running cost is electricity while a cycle runs.",
  },
];

export default function BlogPost3() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }} />
      <PageNavbar />
      <main className="bg-canvas">
        <div className="lyra-container grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px] xl:gap-20">
        <article className="lyra-article max-w-3xl">
          <Breadcrumb crumbs={[
            { label: "Home", href: "/" },
            { label: "Blog", href: "/blog" },
            { label: "Incinerator vs Bio Bin" },
          ]} />

          <div className="article-meta mt-8">
            <span className="px-3 py-1 bg-primary-100 text-primary-700 rounded-full text-xs font-bold uppercase tracking-widest">Hygiene Guide</span>
            <span className="ml-3 text-sm text-gray-500">5 February 2026 · 5 min read</span>
          </div>

          <h1 className="mt-5 font-bold text-3xl sm:text-4xl text-gray-900 leading-tight">
            Sanitary Napkin Incinerator vs Bio Bin — Which is Better for India?
          </h1>

          <p className="mt-4 text-xl text-gray-600 leading-relaxed border-l-4 border-primary-300 pl-5">
            Bio bins accumulate bacteria, require manual handling and create infection risk. Incinerators eliminate all of this — but which is right for your institution?
          </p>

          <div className="article-body">

          <div className="mt-10 space-y-6 text-gray-700 leading-relaxed">
            <h2 className="text-2xl font-bold text-gray-900">How bio bins fail in practice</h2>
            <p>
              The sanitary bio bin (or pedal bin with biodegradable liner) is the most common solution in Indian institution toilets. In theory, it is simple and affordable. In practice, it creates several serious problems:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Manual handling risk:</strong> A housekeeping staff member must physically remove the bin liner containing used napkins — exposing them to blood-borne pathogens, bacteria and viruses.</li>
              <li><strong>Odour and hygiene:</strong> Even sealed bins accumulate odour in warm Indian climates. In high-usage facilities (hospitals, large offices), bins may overflow before end-of-day collection.</li>
              <li><strong>Downstream disposal problem:</strong> Bio bin contents still require proper disposal. Most facilities send them to municipal waste, which is not compliant with SWM Rules 2016 for menstrual waste.</li>
              <li><strong>Pest attraction:</strong> Blood-containing waste in unsealed bins attracts insects and rodents, creating a secondary hygiene risk in the toilet area.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900">How incinerators solve all of this</h2>
            <p>
              A Lyra Enterprises sanitary napkin incinerator burns napkins at high temperature inside the unit — in the toilet itself, immediately after disposal. This means:
            </p>
            <ul className="list-disc pl-6 space-y-2">
              <li><strong>Zero manual handling</strong> — no human touches the waste at any point.</li>
              <li><strong>Zero odour</strong> — complete combustion leaves only sterile ash, no organic residue.</li>
              <li><strong>Zero downstream disposal issue</strong> — the ash produced is sterile and can be disposed as ordinary municipal solid waste.</li>
              <li><strong>Legal compliance</strong> — meets Solid Waste Management Rules 2016 and CPCB guidelines for menstrual waste.</li>
            </ul>

            <h2 className="text-2xl font-bold text-gray-900">Cost comparison</h2>
            <div className="overflow-x-auto rounded-xl border border-gray-200">
              <table className="w-full text-sm">
                <thead>
                  <tr className="bg-gray-50">
                    <th className="px-4 py-3 text-left font-semibold text-gray-700">Factor</th>
                    <th className="px-4 py-3 text-center font-semibold text-gray-700">Bio Bin</th>
                    <th className="px-4 py-3 text-center font-semibold text-primary-700">Incinerator</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { factor: "Upfront cost", bin: "Lower", inc: "Higher" },
                    { factor: "Annual running cost", bin: "Ongoing liner cost", inc: "Electricity only (1.25 kW while running)" },
                    { factor: "Manual handling", bin: "Daily (infection risk)", inc: "Zero" },
                    { factor: "Downstream disposal", bin: "Problem — non-compliant", inc: "Solved — sterile ash" },
                    { factor: "Odour control", bin: "Partial", inc: "Complete" },
                    { factor: "Legal compliance", bin: "Non-compliant SWM 2016", inc: "Fully compliant" },
                    { factor: "Useful life", bin: "1–2 years", inc: "7–10 years" },
                  ].map((row, i) => (
                    <tr key={row.factor} className={i % 2 === 0 ? "bg-white" : "bg-gray-50/50"}>
                      <td className="px-4 py-3 text-gray-600 font-medium">{row.factor}</td>
                      <td className="px-4 py-3 text-center text-gray-600">{row.bin}</td>
                      <td className="px-4 py-3 text-center text-primary-700 font-medium">{row.inc}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <h2 className="text-2xl font-bold text-gray-900">When a bio bin may still make sense</h2>
            <p>
              For very small facilities with fewer than 10 female users per day, a bio bin may be adequate if liners are changed daily and disposed correctly. However, for any facility above this scale — schools, offices, hospitals — the incinerator delivers superior hygiene, compliance and long-term cost efficiency.
            </p>

            <h2 className="text-2xl font-bold text-gray-900">Which Lyra incinerator is right for your facility?</h2>
            <ul className="list-disc pl-6 space-y-2">
              <li><Link href="/products/lyra-micro-incinerator" className="text-primary-600 font-semibold hover:underline">Lyra Micro</Link> — Small schools, clinics, offices under 50 women. 1–5 napkins/cycle.</li>
              <li><Link href="/products/lyra-mini-incinerator" className="text-primary-600 font-semibold hover:underline">Lyra Mini</Link> — Colleges, medium offices, community centres. 5–15 napkins/cycle.</li>
              <li><Link href="/products/lyra-maxi-incinerator" className="text-primary-600 font-semibold hover:underline">Lyra Maxi</Link> — Hospitals, large campuses, industrial facilities. 25–50 napkins/cycle.</li>
            </ul>

            <div className="not-prose grid grid-cols-3 gap-4">
              {incineratorImages.map((m) => (
                <Link key={m.slug} href={`/products/${m.slug}`} className="group text-center">
                  <div className="relative aspect-square rounded-xl bg-gray-50 border border-gray-100 overflow-hidden">
                    <Image
                      src={m.image}
                      alt={m.name}
                      fill
                      className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                      sizes="180px"
                    />
                  </div>
                  <p className="mt-1.5 text-xs font-semibold text-gray-600 group-hover:text-primary-600 transition-colors">{m.name}</p>
                </Link>
              ))}
            </div>

            <p>
              Call us at <Link href="tel:+918122378860" className="text-primary-600 font-semibold hover:underline">{SITE.phoneDisplay}</Link> — tell us your daily user count and we&apos;ll recommend the right model.
            </p>
          </div>

          </div>

          <BlogFaq faqs={faqs} />

          <div className="article-related mt-14">
            <p className="text-sm font-bold text-gray-900 mb-4">Related Articles</p>
            <div className="space-y-3">
              <Link href="/blog/why-every-school-needs-napkin-vending-machine" className="block text-sm text-primary-600 hover:underline">Why Every School Needs a Napkin Vending Machine →</Link>
              <Link href="/blog/upi-vs-coin-vending-machine" className="block text-sm text-primary-600 hover:underline">UPI vs Coin Vending Machine Guide →</Link>
            </div>
          </div>

          <div className="article-cta mt-10">
            <h3 className="font-bold text-gray-900 mb-2">Browse Lyra Incinerators</h3>
            <p className="text-sm text-gray-600 mb-4">Micro, Mini and Maxi — all CPCB & SWM compliant.</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Link href="/products/sanitary-napkin-incinerators" className="px-5 py-2.5 bg-gradient-to-r from-primary-600 to-blue-500 text-white font-bold rounded-full text-sm">View Incinerators</Link>
              <Link href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-[#15803d] text-white font-bold rounded-full text-sm">WhatsApp Us</Link>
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
