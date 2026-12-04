import LocalizedCategoryPage, { categoryMetadata } from "@/i18n/pages/category";

export const metadata = categoryMetadata("hi");

export default function Page() {
  return <LocalizedCategoryPage code="hi" />;
}
