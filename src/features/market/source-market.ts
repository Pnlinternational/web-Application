import { useQuery } from "@tanstack/react-query";
import { useSyncExternalStore } from "react";
import { createPersistedValue } from "@/lib/storage";
import { loadSourceMarkets } from "@/mocks/markets";
import { type SourceMarketCode, sourceMarketCodeSchema } from "./source-market-schemas";

// The market Home shows products from. Kept in this browser for guests and signed-in users alike.
const stored = createPersistedValue({
  key: "pnl.sourceMarket",
  version: 1,
  schema: sourceMarketCodeSchema,
});
const DEFAULT_SOURCE_MARKET: SourceMarketCode = "CN";
const listeners = new Set<() => void>();

export function setSourceMarket(code: SourceMarketCode) {
  stored.write(code);
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function readSourceMarket() {
  return stored.read() ?? DEFAULT_SOURCE_MARKET;
}

export function useSourceMarket() {
  return useSyncExternalStore(subscribe, readSourceMarket);
}

export const sourceMarketKeys = {
  list: () => ["source-markets"] as const,
};

export function useSourceMarkets() {
  const query = useQuery({
    queryKey: sourceMarketKeys.list(),
    // TODO(api): replace mock with GET markets
    queryFn: loadSourceMarkets,
    staleTime: Infinity,
  });
  return {
    data: query.data,
    status: query.status,
    error: query.error,
    retry: () => void query.refetch(),
  };
}
