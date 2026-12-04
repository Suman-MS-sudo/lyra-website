import LocalizedSchemesPage, { schemesMetadata } from "@/i18n/pages/schemes";

export const metadata = schemesMetadata("hi");

export default function Page() {
  return <LocalizedSchemesPage code="hi" />;
}
