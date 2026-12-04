import { localeMetadata, RootShell, viewport as shellViewport } from "../root-shell";

// Root layout for the /te pages, so the server-rendered HTML says <html lang="te">.
export const metadata = localeMetadata("te");
export const viewport = shellViewport;

export default function LocaleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="te">{children}</RootShell>;
}
