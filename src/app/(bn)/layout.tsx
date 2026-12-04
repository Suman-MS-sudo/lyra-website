import { localeMetadata, RootShell, viewport as shellViewport } from "../root-shell";

// Root layout for the /bn pages, so the server-rendered HTML says <html lang="bn">.
export const metadata = localeMetadata("bn");
export const viewport = shellViewport;

export default function LocaleLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="bn">{children}</RootShell>;
}
