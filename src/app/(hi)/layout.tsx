import { localeMetadata, RootShell, viewport as shellViewport } from "../root-shell";

// Root layout for the /hi pages, so the server-rendered HTML says <html lang="hi">.
export const metadata = localeMetadata("hi");
export const viewport = shellViewport;

export default function LocaleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="hi">{children}</RootShell>;
}
