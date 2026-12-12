import Link from "next/link";
import { cabinetFamilies, cabinetOf, formatINR } from "@/lib/data";

/** Table text; translated pages pass their own. `{n}` is replaced with a number. */
export type CabinetTableLabels = {
  swipe: string;
  caption: string;
  model: string;
  napkins: string;
  motors: string;
  motor: string;
  note: string;
  plusGst: string;
};

const EN: CabinetTableLabels = {
  swipe: "Swipe sideways to see every size →",
  caption: "Sanitary napkin vending machine price by cabinet size, ex-GST",
  model: "Model",
  napkins: "{n} napkins",
  motors: "{n} motors",
  motor: "{n} motor",
  note: "Prices exclude 18% GST; delivery is charged by location. QR and Wave models come in the Solo cabinet only.",
  plusGst: "plus GST",
};

const n = (text: string, value: number) => text.replace("{n}", String(value));

/** Price of each model in its Solo (25), Duo (50) and Quad (100 napkin) cabinet, ex-GST; every price links to its page. */
export default function CabinetPriceTable({ className = "", labels = EN }: { className?: string; labels?: CabinetTableLabels }) {
  const head = cabinetFamilies[0].sizes;
  return (
    <div className={className}>
      <p className="table-hint">{labels.swipe}</p>
      <div className="table-scroll mt-3 overflow-x-auto rounded-[20px] border border-line bg-surface">
        <table className="w-full min-w-[640px] text-sm">
          <caption className="sr-only">{labels.caption}</caption>
          <thead className="bg-subtle">
            <tr>
              <th scope="col" className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">{labels.model}</th>
              {head.map((s) => {
                const cab = cabinetOf(s)!;
                return (
                  <th key={s.capacity} scope="col" className="px-4 py-4 text-center font-display text-[13px] font-semibold text-ink">
                    {cab.name}
                    <span className="block text-[11px] font-medium text-muted">
                      {n(labels.napkins, s.capacity!)} · {n(cab.motors === 1 ? labels.motor : labels.motors, cab.motors)}
                    </span>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody className="divide-y divide-line">
            {cabinetFamilies.map(({ base, sizes }) => (
              <tr key={base.slug}>
                <th scope="row" className="px-5 py-3.5 text-left font-medium text-ink">{base.name.replace(/^Solo /, "")}</th>
                {sizes.map((s) => (
                  <td key={s.slug} className="px-4 py-3.5 text-center tabular">
                    <Link
                      href={`/products/${s.slug}`}
                      className="font-semibold text-brand hover:underline"
                      aria-label={`${s.name}, ${n(labels.napkins, s.capacity!)}: ${formatINR(s.price)} ${labels.plusGst}`}
                    >
                      {formatINR(s.price)}
                    </Link>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[12.5px] text-muted">{labels.note}</p>
    </div>
  );
}
