import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import PageNavbar from "@/components/PageNavbar";
import PageFooter from "@/components/PageFooter";
import PageHero from "@/components/page/PageHero";
import Section from "@/components/page/Section";
import FaqList from "@/components/page/FaqList";
import { CtaBand } from "@/components/page/Blocks";
import AddToCartButton from "@/components/AddToCartButton";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { IconCheck } from "@/components/store/icons";
import { SITE, vendingMachines, allVendingMachines, formatINR } from "@/lib/data";
import CabinetPriceTable from "@/components/page/CabinetPriceTable";
import { fill, getContent } from "@/i18n/content";
import { localizedPath, pageAlternates, LOCALES, type TranslatedLocale } from "@/i18n/locales";

const PAGE = "category" as const;

export function categoryMetadata(code: TranslatedLocale): Metadata {
  const c = getContent(code).category;
  const title = fill(c.title);
  const description = fill(c.description);
  const url = `${SITE.url}${localizedPath(PAGE, code)}`;
  return {
    title: { absolute: title },
    description,
    alternates: pageAlternates(PAGE, code),
    openGraph: { title, description, url, locale: `${code}_IN`, images: [{ url: `${SITE.url}/images/og-image.jpg`, width: 1200, height: 630 }] },
    twitter: { card: "summary_large_image", title, description, images: [`${SITE.url}/images/og-image.jpg`] },
  };
}

export default function LocalizedCategoryPage({ code }: { code: TranslatedLocale }) {
  const t = getContent(code);
  const c = t.category;
  const url = `${SITE.url}${localizedPath(PAGE, code)}`;
  const faqs = c.faqs.map((f) => ({ q: fill(f.q), a: fill(f.a) }));
  const note = (slug: string) => t.vm[slug as keyof typeof t.vm];

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: fill(c.title),
        description: fill(c.description),
        inLanguage: LOCALES.find((l) => l.code === code)!.hreflang,
        isPartOf: { "@id": `${SITE.url}/#website` },
        publisher: { "@id": `${SITE.url}/#organization` },
      },
      {
        "@type": "ItemList",
        numberOfItems: allVendingMachines.length,
        itemListElement: allVendingMachines.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.fullName, url: `${SITE.url}/products/${p.slug}` })),
      },
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: t.ui.home, item: SITE.url },
          { "@type": "ListItem", position: 2, name: t.ui.vendingMachines, item: url },
        ],
      },
      { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  const rows: { label: string; value: (slug: string) => React.ReactNode }[] = [
    { label: t.ui.payment, value: (s) => note(s).payment },
    { label: t.ui.connectivity, value: (s) => note(s).connectivity },
    {
      label: t.ui.cloudReports,
      value: (s) =>
        vendingMachines.find((p) => p.slug === s)?.compare?.cloudReports === "Yes" ? (
          <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-emerald-50 text-emerald-700" role="img" aria-label={t.ui.yes}>
            <IconCheck className="h-3.5 w-3.5" strokeWidth={2.4} />
          </span>
        ) : (
          <span className="text-muted" role="img" aria-label={t.ui.no}>—</span>
        ),
    },
    { label: t.ui.priceExGst, value: (s) => <span className="font-semibold text-ink tabular">{formatINR(vendingMachines.find((p) => p.slug === s)!.price)}</span> },
  ];

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageNavbar />
      <main className="bg-canvas">
        <PageHero
          topBar={<LanguageSwitcher page={PAGE} current={code} />}
          crumbs={[{ label: t.ui.home, href: "/" }, { label: t.ui.vendingMachines }]}
          eyebrow={c.eyebrow}
          title={c.h1}
          lead={<p>{fill(c.lead)}</p>}
          points={c.points}
          actions={
            <>
              <Link href="#models" className="btn btn-primary h-12 px-6">{fill(c.modelsH2)}</Link>
              <Link href={localizedPath("price", code)} className="btn btn-secondary h-12 px-6">{t.ui.priceList}</Link>
            </>
          }
          images={vendingMachines.filter((p) => p.popular || p.slug === "push-button-vending-machine").map((p) => ({ src: p.image, alt: p.fullName }))}
        />

        <Section id="models" title={fill(c.modelsH2)}>
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {vendingMachines.map((p) => (
              <li key={p.slug} className="flex flex-col overflow-hidden rounded-[24px] border border-line bg-surface">
                <Link href={`/products/${p.slug}`} className="relative block aspect-[4/3] bg-subtle" tabIndex={-1} aria-hidden>
                  <Image src={p.image} alt={p.fullName} fill sizes="(max-width: 640px) 90vw, 300px" className="object-contain p-6" />
                </Link>
                <div className="flex flex-1 flex-col p-5">
                  <h3 className="font-display text-lg font-semibold text-ink">
                    <Link href={`/products/${p.slug}`} className="hover:text-brand">{p.name}</Link>
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-body">{note(p.slug).note}</p>
                  <ul className="mt-3 space-y-1.5">
                    {note(p.slug).features.map((f) => (
                      <li key={f} className="flex items-start gap-2 text-[13px] leading-snug text-body">
                        <IconCheck className="mt-0.5 h-3.5 w-3.5 flex-none text-brand" strokeWidth={2.4} />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto flex items-end justify-between gap-3 pt-5">
                    <p>
                      <span className="font-display text-xl font-semibold text-ink tabular">{formatINR(p.price)}</span>
                      <span className="block text-[11.5px] text-muted">{t.ui.plusGst}</span>
                    </p>
                    <AddToCartButton slug={p.slug} name={p.fullName} price={p.price} variant="compact" />
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </Section>

        <Section id="cabinet-sizes" tone="subtle" title={t.cabinet.h2}>
          <div className="max-w-3xl space-y-3 text-[16px] leading-relaxed text-body">
            <p>{fill(t.cabinet.intro)}</p>
            <p>{fill(t.cabinet.choose)}</p>
          </div>
          <CabinetPriceTable className="mt-6" labels={t.cabinet.table} />
        </Section>

        <Section title={c.compareH2}>
          <div className="table-scroll overflow-x-auto rounded-[20px] border border-line bg-surface">
            <table className="w-full min-w-[860px] text-sm">
              <thead className="bg-subtle">
                <tr>
                  <th className="sticky left-0 bg-subtle px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{t.ui.model}</th>
                  {vendingMachines.map((p) => (
                    <th key={p.slug} className="px-4 py-4 text-center font-display text-[13px] font-semibold text-ink">
                      <Link href={`/products/${p.slug}`} className="hover:text-brand">{p.name}</Link>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-line">
                {rows.map((r) => (
                  <tr key={r.label}>
                    <td className="sticky left-0 bg-surface px-5 py-3.5 font-medium text-ink">{r.label}</td>
                    {vendingMachines.map((p) => (
                      <td key={p.slug} className="px-4 py-3.5 text-center text-body">{r.value(p.slug)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Section>

        <Section id="buying-guide" tone="subtle" title={c.guideH2}>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {c.guide.map(([h, b]) => (
              <div key={h} className="rounded-[20px] border border-line bg-surface p-6">
                <h3 className="font-display text-base font-semibold text-ink">{h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-body">{fill(b)}</p>
              </div>
            ))}
          </div>
        </Section>

        <Section title={c.whatH2} narrow>
          <div className="space-y-4 text-[16px] leading-[1.8] text-body">
            <p>{fill(c.whatP1)}</p>
            <p>{fill(c.whatP2)}</p>
            <p>
              <Link href={localizedPath("price", code)} className="font-medium text-brand hover:underline">{t.ui.priceList} →</Link>{" "}
              <Link href={localizedPath("schemes", code)} className="ml-3 font-medium text-brand hover:underline">{t.ui.schemes} →</Link>
            </p>
          </div>
        </Section>

        <Section tone="subtle" title={t.ui.faq} narrow>
          <FaqList items={faqs} />
        </Section>

        <CtaBand title={c.ctaTitle} body={c.ctaBody} primary={{ href: SITE.whatsapp, label: t.ui.whatsapp }} />
      </main>
      <PageFooter />
    </>
  );
}
