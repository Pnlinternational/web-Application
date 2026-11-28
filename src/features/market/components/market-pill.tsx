import { useState } from "react";
import { StrokeIcon } from "@/components/icons/icon";
import { useSourceMarket, useSourceMarkets } from "../source-market";
import { MarketBadge } from "./market-badge";
import { SourceMarketModal } from "./source-market-modal";

/** Header pill: current market's code badge and name; opens "Choose a market". */
export function MarketPill() {
  const code = useSourceMarket();
  const { data: markets } = useSourceMarkets();
  const market = markets?.find((option) => option.code === code);
  const [open, setOpen] = useState(false);
  const name = market?.name ?? code;

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={`Market: ${name}. Change market`}
        onClick={() => setOpen(true)}
        className="flex h-11 min-w-0 items-center gap-1.5 rounded-md bg-tint pr-2.5 pl-1.5 text-label whitespace-nowrap text-ink transition-colors duration-150 ease-out hover-pointer:bg-tint-hover"
      >
        <MarketBadge
          code={code}
          tone={market?.badgeTone ?? "blue"}
          className="size-7.5 rounded-xs text-badge"
        />
        <span className="truncate">{name}</span>
        <StrokeIcon name="chevronDown" size={14} className="shrink-0 text-muted" />
      </button>
      <SourceMarketModal opened={open} onClose={() => setOpen(false)} />
    </>
  );
}
