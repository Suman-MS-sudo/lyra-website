import Link from "next/link";
import { cabinetFamilies, cabinetOf, formatINR } from "@/lib/data";

/** Price of each model in its Solo (25), Duo (50) and Quad (100 napkin) cabinet, ex-GST; every price links to its page. */
export default function CabinetPriceTable({ className = "" }: { className?: string }) {
  const head = cabinetFamilies[0].sizes;
  return (
    <div className={className}>
      <p className="table-hint">Swipe sideways to see every size →</p>
      <div className="table-scroll mt-3 overflow-x-auto rounded-[20px] border border-line bg-surface">
        <table className="w-full min-w-[640px] text-sm">
          <caption className="sr-only">Sanitary napkin vending machine price by cabinet size, ex-GST</caption>
          <thead className="bg-subtle">
            <tr>
              <th scope="col" className="px-5 py-4 text-left text-[11px] font-semibold uppercase tracking-[0.14em] text-muted">Model</th>
              {head.map((s) => {
                const cab = cabinetOf(s)!;
                return (
                  <th key={s.capacity} scope="col" className="px-4 py-4 text-center font-display text-[13px] font-semibold text-ink">
                    {cab.name}
                    <span className="block text-[11px] font-medium text-muted">
                      {s.capacity} napkins · {cab.motors} motor{cab.motors === 1 ? "" : "s"}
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
                    <Link href={`/products/${s.slug}`} className="font-semibold text-brand hover:underline" aria-label={`${s.name}, ${s.capacity} napkins: ${formatINR(s.price)} plus GST`}>
                      {formatINR(s.price)}
                    </Link>
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-[12.5px] text-muted">Prices exclude 18% GST; delivery is charged by location. QR and Wave models come in the Solo cabinet only.</p>
    </div>
  );
}
