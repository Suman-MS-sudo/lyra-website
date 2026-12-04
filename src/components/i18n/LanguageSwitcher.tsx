import { LOCALES, localizedPath, type LocaleCode, type LocalizedPage } from "@/i18n/locales";

/**
 * Language links shown at the top of the hero on translated pages and their English originals.
 * Plain <a> links: each language has its own root layout, so switching is a full page load anyway.
 */
export default function LanguageSwitcher({ page, current }: { page: LocalizedPage; current: LocaleCode }) {
  return (
    <nav aria-label="Language">
      <ul className="flex flex-wrap items-center gap-y-1 text-sm">
        {LOCALES.map((l, i) => (
          <li key={l.code} className="flex items-center">
            {i > 0 && (
              <span aria-hidden className="px-1.5 text-line-strong">
                |
              </span>
            )}
            {l.code === current ? (
              <span aria-current="page" lang={l.code} className="rounded-full bg-brand-soft px-2.5 py-1 font-semibold text-brand">
                {l.label}
              </span>
            ) : (
              <a href={localizedPath(page, l.code)} hrefLang={l.code} lang={l.code} className="rounded-full px-2.5 py-1 text-body hover:bg-subtle hover:text-ink">
                {l.label}
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}
