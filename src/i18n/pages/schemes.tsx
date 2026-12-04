import type { Metadata } from "next";
import Link from "next/link";
import PageNavbar from "@/components/PageNavbar";
import PageFooter from "@/components/PageFooter";
import Breadcrumb from "@/components/Breadcrumb";
import LanguageSwitcher from "@/components/i18n/LanguageSwitcher";
import { SITE } from "@/lib/data";
import { fill, getContent } from "@/i18n/content";
import { localizedPath, pageAlternates, LOCALES, type TranslatedLocale } from "@/i18n/locales";

const PAGE = "schemes" as const;

export function schemesMetadata(code: TranslatedLocale): Metadata {
  const c = getContent(code).schemes;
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

/** Mirrors the English /government-schemes-menstrual-hygiene layout. */
export default function LocalizedSchemesPage({ code }: { code: TranslatedLocale }) {
  const t = getContent(code);
  const c = t.schemes;
  const url = `${SITE.url}${localizedPath(PAGE, code)}`;
  const faqs = c.faqs.map((f) => ({ q: fill(f.q), a: fill(f.a) }));

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": `${url}#webpage`,
        url,
        name: fill(c.title),
        description: fill(c.description),
        inLanguage: LOCALES.find((l) => l.code === code)!.hreflang,
        isPartOf: { "@id": `${SITE.url}/#website` },
        publisher: { "@id": `${SITE.url}/#organization` },
        breadcrumb: {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: t.ui.home, item: SITE.url },
            { "@type": "ListItem", position: 2, name: t.ui.schemes, item: url },
          ],
        },
      },
      { "@type": "FAQPage", mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <PageNavbar />

      <main className="bg-white">
        <section className="bg-[#f6f8fc] py-14 sm:py-20">
          <div className="lyra-container max-w-5xl">
            <div className="mb-5">
              <LanguageSwitcher page={PAGE} current={code} />
            </div>
            <Breadcrumb crumbs={[{ label: t.ui.home, href: "/" }, { label: t.ui.schemes }]} />
            <div className="lyra-eyebrow mb-5 mt-6">{c.eyebrow}</div>
            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">{c.h1}</h1>
            <p className="mt-5 max-w-3xl text-lg leading-relaxed text-slate-600">{fill(c.lead)}</p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-primary">{c.ctaQuote}</Link>
              <Link href={SITE.whatsapp} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">{t.ui.whatsapp}</Link>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm text-slate-500">
              {c.badges.map((b) => (
                <span key={b} className="flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 flex-shrink-0 rounded-full bg-primary-500" />
                  {b}
                </span>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="lyra-container max-w-5xl">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{c.centralH2}</h2>
            <p className="mt-3 max-w-3xl text-slate-600">{c.centralLead}</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {c.central.map((s) => (
                <div key={s.name} className="lyra-card p-6">
                  <h3 className="text-lg font-semibold text-slate-900">{s.name}</h3>
                  <p className="mt-1 text-xs font-medium uppercase tracking-wide text-primary-600">{s.dept}</p>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{s.covers}</p>
                  <dl className="mt-4 space-y-2 border-t border-slate-100 pt-4 text-sm">
                    <div className="flex gap-2">
                      <dt className="w-28 flex-shrink-0 font-semibold text-slate-500">{c.forLabel}</dt>
                      <dd className="text-slate-700">{s.forWhom}</dd>
                    </div>
                    <div className="flex gap-2">
                      <dt className="w-28 flex-shrink-0 font-semibold text-slate-500">{c.howLabel}</dt>
                      <dd className="text-slate-700">{s.route}</dd>
                    </div>
                  </dl>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding bg-[#f6f8fc]">
          <div className="lyra-container max-w-5xl">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{c.stateH2}</h2>
            <p className="mt-3 max-w-3xl text-slate-600">{c.stateLead}</p>
            <div className="mt-8 overflow-x-auto">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-slate-300 text-xs uppercase tracking-wide text-slate-500">
                    <th className="py-3 pr-4 font-semibold">{c.colState}</th>
                    <th className="py-3 pr-4 font-semibold">{c.colScheme}</th>
                    <th className="py-3 font-semibold">{c.colCovers}</th>
                  </tr>
                </thead>
                <tbody>
                  {c.states.map((s) => (
                    <tr key={s.state} className="border-b border-slate-200 align-top">
                      <td className="py-4 pr-4 font-semibold text-slate-900">{s.state}</td>
                      <td className="py-4 pr-4 text-slate-700">{s.scheme}</td>
                      <td className="py-4 text-slate-600">{s.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-xs text-slate-500">{c.otherStates}</p>
          </div>
        </section>

        <section className="section-padding">
          <div className="lyra-container max-w-5xl">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{c.otherH2}</h2>
            <p className="mt-3 max-w-3xl text-slate-600">{c.otherLead}</p>
            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {c.other.map((r) => (
                <div key={r.name} className="lyra-card p-6">
                  <div className="flex flex-wrap items-start justify-between gap-x-3 gap-y-2">
                    <h3 className="text-lg font-semibold text-slate-900">{r.name}</h3>
                    <span className="whitespace-nowrap rounded-full border border-slate-200 bg-slate-50 px-2.5 py-0.5 text-xs font-medium text-slate-500">{r.tag}</span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{r.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="lyra-container max-w-5xl">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{c.machinesH2}</h2>
            <p className="mt-3 max-w-3xl text-slate-600">{c.machinesLead}</p>
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {c.machines.map((m) => {
                const href = m.href === "{pricePage}" ? localizedPath("price", code) : m.href;
                return (
                  <Link key={href} href={href} className="lyra-card p-5 hover:border-primary-300">
                    <h3 className="text-base font-semibold text-slate-900">{m.name}</h3>
                    <p className="mt-1 text-sm text-slate-600">{m.note}</p>
                    <span className="mt-3 inline-block text-sm font-semibold text-primary-600">{t.ui.viewDetails} →</span>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>

        <section className="theme-light section-padding bg-slate-900 text-white">
          <div className="lyra-container max-w-5xl">
            <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{c.helpH2}</h2>
            <div className="mt-8 grid gap-6 sm:grid-cols-2">
              {c.help.map(([h, d]) => (
                <div key={h}>
                  <h3 className="text-base font-semibold text-white">{h}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-slate-300">{d}</p>
                </div>
              ))}
            </div>
            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              <Link href="/contact" className="btn btn-primary">{c.ctaDocs}</Link>
              <Link href="/service-areas" className="btn border border-white/20 bg-white/10 px-7 py-3.5 text-white hover:bg-white/15">{c.ctaCoverage}</Link>
            </div>
          </div>
        </section>

        <section className="section-padding">
          <div className="lyra-container max-w-3xl">
            <h2 className="text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">{c.faqH2}</h2>
            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((f) => (
                <details key={f.q} className="group py-5">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-base font-semibold text-slate-900">
                    {f.q}
                    <span className="text-primary-600 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="mt-3 text-sm leading-relaxed text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
            <p className="mt-10 rounded-2xl border border-slate-200 bg-slate-50 p-5 text-xs leading-relaxed text-slate-500">{c.disclaimer}</p>
          </div>
        </section>
      </main>

      <PageFooter />
    </>
  );
}
