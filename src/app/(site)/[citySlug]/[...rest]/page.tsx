import { notFound } from "next/navigation";

/**
 * Unknown multi-segment URLs (/a/b, /hi/unknown-page) would otherwise fall through to Next's
 * unbranded 404, because the app has several root layouts (one per language) and no single
 * app/layout.tsx. Matching them here renders the branded (site)/not-found.tsx instead.
 */
export default function UnknownPath() {
  notFound();
}
