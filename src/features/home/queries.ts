import { skipToken, useQuery } from "@tanstack/react-query";
import { useSession } from "@/features/auth/queries";
import type { User } from "@/features/auth/schemas";
import { MARKET_CURRENCY, useMarket } from "@/features/market/market";
import type { SourceMarketCode } from "@/features/market/source-market-schemas";
import { loadActiveOrder, loadCategories, loadHomeSections } from "@/mocks/home";
import { homeKeys } from "./query-keys";

/** The shopper's currency: the account's country when signed in, else the guest's choice (NGN). */
export function useShopCurrency() {
  const { data: user } = useSession();
  return MARKET_CURRENCY[useMarket(user)];
}

export function useHomeSections(market: SourceMarketCode) {
  const currency = useShopCurrency();
  const query = useQuery({
    queryKey: homeKeys.sections(market, currency),
    // TODO(api): replace mock with GET home sections for the selected market
    queryFn: () => loadHomeSections({ market, currency }),
  });
  return {
    data: query.data,
    status: query.status,
    error: query.error,
    /** True while a first load or a retry after an error is running. */
    isFetching: query.isFetching,
    retry: () => void query.refetch(),
  };
}

/** Category bar links. */
export function useHomeCategories() {
  const query = useQuery({
    queryKey: homeKeys.categories(),
    // TODO(api): replace mock with GET categories
    queryFn: loadCategories,
    staleTime: Infinity,
  });
  return { data: query.data, status: query.status, error: query.error, retry: query.refetch };
}

/** Hero tracker card; guests have none. */
export function useActiveOrder(user: User | null | undefined) {
  const query = useQuery({
    queryKey: homeKeys.activeOrder(user?.id ?? "guest"),
    // TODO(api): replace mock with GET the customer's latest active order
    queryFn: user ? loadActiveOrder : skipToken,
  });
  return { data: query.data, status: query.status, error: query.error, retry: query.refetch };
}
