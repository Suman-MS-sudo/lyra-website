import { localeMetadata, RootShell, viewport as shellViewport } from "../root-shell";

// Root layout for the /kn pages, so the server-rendered HTML says <html lang="kn">.
export const metadata = localeMetadata("kn");
export const viewport = shellViewport;

export default function LocaleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="kn">{children}</RootShell>;
}
