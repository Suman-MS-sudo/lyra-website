import LocalizedPricePage, { priceMetadata } from "@/i18n/pages/price";

export const metadata = priceMetadata("hi");

export default function Page() {
  return <LocalizedPricePage code="hi" />;
}
