import type { SourceMarketCode } from "@/features/market/source-market-schemas";
import type { CurrencyCode } from "@/lib/currency";

export const homeKeys = {
  all: ["home"] as const,
  sections: (market: SourceMarketCode, currency: CurrencyCode) =>
    [...homeKeys.all, "sections", market, currency] as const,
  categories: () => [...homeKeys.all, "categories"] as const,
  activeOrder: (userId: string) => [...homeKeys.all, "active-order", userId] as const,
};
