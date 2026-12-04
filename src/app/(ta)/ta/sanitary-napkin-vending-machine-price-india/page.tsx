import LocalizedPricePage, { priceMetadata } from "@/i18n/pages/price";

export const metadata = priceMetadata("ta");

export default function Page() {
  return <LocalizedPricePage code="ta" />;
}
