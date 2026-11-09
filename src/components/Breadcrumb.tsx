import Link from "next/link";

type Crumb = { label: string; href?: string };

export default function Breadcrumb({ crumbs }: { crumbs: Crumb[] }) {
  const parent = crumbs[crumbs.length - 2];
  return (
    <nav aria-label="Breadcrumb">
      {/* Phones get an app-style back pill to the parent page */}
      {parent?.href && (
        <Link href={parent.href} className="inline-flex h-10 items-center gap-1 rounded-full border border-line bg-surface pl-2.5 pr-4 text-[13px] font-medium text-ink md:hidden">
          <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={2}>
            <path d="m15 6-6 6 6 6" />
          </svg>
          {parent.label}
        </Link>
      )}
      <ol className="flex flex-wrap items-center gap-x-1.5 text-[13px] text-muted max-md:hidden lg:gap-y-1.5">
        {crumbs.map((crumb, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && (
              <svg aria-hidden viewBox="0 0 24 24" className="h-3.5 w-3.5 text-line-strong" fill="none" stroke="currentColor" strokeWidth={2}>
                <path d="m9 6 6 6-6 6" />
              </svg>
            )}
            {crumb.href ? (
              <Link href={crumb.href} className="inline-block py-1.5 transition-colors hover:text-ink lg:py-0">
                {crumb.label}
              </Link>
            ) : (
              <span aria-current="page" className="font-medium text-ink">
                {crumb.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  );
}
