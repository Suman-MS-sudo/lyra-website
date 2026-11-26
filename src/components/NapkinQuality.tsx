import { BIS_LICENCE, NAPKIN_MAKER, NAPKIN_SPECS, NAPKIN_TESTS, WHO_GMP, type NapkinSpec } from "@/lib/napkin-quality";
import { IconCheck, IconShield } from "@/components/store/icons";

function SpecTable({ spec }: { spec: NapkinSpec }) {
  return (
    <div className="overflow-hidden rounded-[20px] border border-line bg-surface">
      <div className="border-b border-line bg-subtle px-5 py-3">
        <p className="font-display text-[15px] font-semibold text-ink">{spec.name}</p>
        <p className="text-xs text-muted">{spec.variant}</p>
      </div>
      <dl className="divide-y divide-line text-sm">
        {spec.specs.map((s) => (
          <div key={s.label} className="grid grid-cols-[42%_1fr] gap-3 px-5 py-2.5">
            <dt className="text-muted">{s.label}</dt>
            <dd className="font-medium text-ink">{s.value}</dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

/**
 * "Napkin quality" section: manufacturer, certificates, lab results and specs.
 * Pass `slug` to show one napkin's specs (product page); omit it to show both (rental page).
 */
export default function NapkinQuality({
  slug,
  id = "napkin-quality",
  tone = "canvas",
  title = "Quality you can check",
}: {
  slug?: string;
  id?: string;
  tone?: "canvas" | "subtle";
  title?: string;
}) {
  const specs = slug ? NAPKIN_SPECS.filter((s) => s.slug === slug) : NAPKIN_SPECS;
  return (
    <section id={id} className={`scroll-mt-44 border-t border-line py-14 sm:py-20 ${tone === "subtle" ? "bg-subtle" : "bg-canvas"}`}>
      <div className="lyra-container">
        <p className="kicker">Napkin quality</p>
        <h2 className="mt-3 text-3xl font-semibold tracking-tight text-ink">{title}</h2>
        <p className="mt-4 max-w-3xl text-[16px] leading-[1.8] text-body">
          Lyra napkins are made for us by <strong className="text-ink">{NAPKIN_MAKER.name}</strong>, {NAPKIN_MAKER.place}: ultra-thin, winged pads with a
          super-absorbent gel core and a skin-friendly pH, individually wrapped and sized to dispense reliably from every Lyra machine.
        </p>

        <div className="mt-8 grid gap-4 md:grid-cols-2">
          <div className="rounded-[20px] border border-primary-500/40 bg-brand-soft p-5">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-brand">
              <IconShield className="h-4 w-4" /> WHO-GMP certified manufacturer
            </p>
            <p className="mt-2 text-sm leading-relaxed text-body">
              {NAPKIN_MAKER.name} holds WHO-GMP certificate <strong className="text-ink">{WHO_GMP.number}</strong>, issued by {WHO_GMP.issuer} for the{" "}
              {WHO_GMP.scope}. Registered {WHO_GMP.registered}; recertification due {WHO_GMP.recertification}, with yearly surveillance audits.{" "}
              <a href={WHO_GMP.verifyUrl} target="_blank" rel="noopener noreferrer" className="font-medium text-brand hover:underline">
                Verify at eucert.co.uk
              </a>
            </p>
          </div>
          <div className="rounded-[20px] border border-line bg-surface p-5">
            <p className="flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-muted">
              <IconShield className="h-4 w-4 text-brand" /> BIS licence for {BIS_LICENCE.standard}
            </p>
            <p className="mt-2 text-sm leading-relaxed text-body">
              The manufacturer holds Bureau of Indian Standards licence <strong className="text-ink">{BIS_LICENCE.number}</strong> for sanitary napkins
              made to {BIS_LICENCE.standard}, the Indian Standard for sanitary napkins.
            </p>
          </div>
        </div>

        <h3 className="mt-10 font-display text-xl font-semibold text-ink">Laboratory tested to {NAPKIN_TESTS.standard}</h3>
        <p className="mt-2 max-w-3xl text-sm leading-relaxed text-muted">
          Independent laboratory results for the manufacturer&apos;s {NAPKIN_TESTS.sample}, tested {NAPKIN_TESTS.tested}.
        </p>
        <p className="table-hint">Swipe sideways to see every column →</p>
        <div className="table-scroll mt-4 overflow-x-auto rounded-[20px] border border-line bg-surface">
          <table className="w-full min-w-[560px] text-left text-sm">
            <thead className="bg-subtle">
              <tr>
                {["Test", "Result", "IS 5405 limit"].map((h) => (
                  <th key={h} scope="col" className="px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-line text-body">
              {NAPKIN_TESTS.results.map((r) => (
                <tr key={r.test}>
                  <th scope="row" className="px-5 py-3 font-medium text-ink">{r.test}</th>
                  <td className="px-5 py-3">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-300">
                      <IconCheck className="h-4 w-4" strokeWidth={2.4} /> {r.result}
                    </span>
                  </td>
                  <td className="px-5 py-3 text-muted">{r.limit}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <h3 className="mt-10 font-display text-xl font-semibold text-ink">Manufacturer&apos;s specification</h3>
        <div className={`mt-4 grid gap-4 ${specs.length > 1 ? "md:grid-cols-2" : "max-w-xl"}`}>
          {specs.map((s) => (
            <SpecTable key={s.slug} spec={s} />
          ))}
        </div>
      </div>
    </section>
  );
}
