import LocalizedPricePage, { priceMetadata } from "@/i18n/pages/price";

export const metadata = priceMetadata("bn");

export default function Page() {
  return <LocalizedPricePage code="bn" />;
}
