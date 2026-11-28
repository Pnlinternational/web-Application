import { useRouterState } from "@tanstack/react-router";
import { z } from "zod";

// Dev-only switches for viewing Home states and the add-to-cart failure path:
//   ?homeState=loading|empty|error|offline   ?cartFail=1
// Behind import.meta.env.DEV, so production builds always get the real behaviour.
const homeStateSchema = z.enum(["loading", "empty", "error", "offline"]);
export type ForcedHomeState = z.infer<typeof homeStateSchema>;

function useSearchParam(name: string) {
  const searchStr = useRouterState({ select: (state) => state.location.searchStr });
  return new URLSearchParams(searchStr).get(name);
}

export function useForcedHomeState(): ForcedHomeState | null {
  const value = useSearchParam("homeState");
  if (!import.meta.env.DEV) return null;
  const parsed = homeStateSchema.safeParse(value);
  return parsed.success ? parsed.data : null;
}

export function useForcedCartFailure() {
  const value = useSearchParam("cartFail");
  return import.meta.env.DEV && value === "1";
}
