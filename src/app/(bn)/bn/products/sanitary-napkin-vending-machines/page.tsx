import LocalizedCategoryPage, { categoryMetadata } from "@/i18n/pages/category";

export const metadata = categoryMetadata("bn");

export default function Page() {
  return <LocalizedCategoryPage code="bn" />;
}
