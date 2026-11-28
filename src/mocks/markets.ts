import { mockLatency } from "@/features/account/mock-backend";
import type { SourceMarket } from "@/features/market/source-market-schemas";

// Design sample data (MarketSheet / WebHome market list). Replaced by GET markets later.
export const MOCK_SOURCE_MARKETS: readonly SourceMarket[] = [
  {
    code: "CN",
    name: "China",
    description: "Taobao, 1688, Pinduoduo and AliExpress",
    badgeTone: "rose",
  },
  {
    code: "US",
    name: "United States",
    description: "Amazon and other US stores",
    badgeTone: "blue",
  },
  { code: "GB", name: "United Kingdom", description: "Stores across the UK", badgeTone: "blue" },
  { code: "EU", name: "Europe", description: "Stores across Europe", badgeTone: "blue" },
  { code: "TR", name: "Turkey", description: "Stores across Turkey", badgeTone: "rose" },
  { code: "JP", name: "Japan", description: "Stores across Japan", badgeTone: "sand" },
];

export async function loadSourceMarkets() {
  await mockLatency();
  return [...MOCK_SOURCE_MARKETS];
}
