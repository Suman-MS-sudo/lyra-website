import { baseMetadata, RootShell, viewport as shellViewport } from "../root-shell";

// English site. See root-shell.tsx for why there is no app/layout.tsx.
export const metadata = baseMetadata;
export const viewport = shellViewport;

export default function SiteLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <RootShell lang="en">{children}</RootShell>;
}
