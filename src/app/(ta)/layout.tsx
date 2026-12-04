import { localeMetadata, RootShell, viewport as shellViewport } from "../root-shell";

// Root layout for the /ta pages, so the server-rendered HTML says <html lang="ta">.
export const metadata = localeMetadata("ta");
export const viewport = shellViewport;

export default function LocaleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="ta">{children}</RootShell>;
}
