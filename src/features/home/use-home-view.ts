import { useSourceMarket } from "@/features/market/source-market";
import { useOnline } from "@/lib/use-online";
import { useForcedHomeState } from "./dev-flags";
import { useHomeSections } from "./queries";
import type { HomeSection } from "./schemas";

export type HomeView =
  | { state: "loading" }
  | { state: "content"; sections: HomeSection[] }
  | { state: "empty" | "error" | "offline" };

function noop() {}

/**
 * What Home shows. Offline with sections already loaded keeps them on screen (StaleNote says
 * so); offline with nothing loaded shows the offline message. A retry after an error shows the
 * skeleton again. Changing market changes the query key, so it loads (skeleton) again too.
 */
export function useHomeView(): { view: HomeView; retry: () => void } {
  const market = useSourceMarket();
  const sections = useHomeSections(market);
  const online = useOnline();
  const forced = useForcedHomeState();

  if (forced) return { view: { state: forced }, retry: noop };

  const { data, retry } = sections;
  if (data) {
    return {
      view: data.length > 0 ? { state: "content", sections: data } : { state: "empty" },
      retry,
    };
  }
  if (!online) return { view: { state: "offline" }, retry };
  if (sections.status === "error" && !sections.isFetching)
    return { view: { state: "error" }, retry };
  return { view: { state: "loading" }, retry };
}
