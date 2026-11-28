import { Button } from "@hackert-ui/ui";
import { type KeyboardEvent, useRef, useState } from "react";
import { Icon } from "@/components/icons/icon";
import { ResponsiveModal } from "@/components/ui/responsive-modal";
import { useShopCurrency } from "@/features/home/queries";
import { cn } from "@/lib/cn";
import { CURRENCY_NOUN } from "../market";
import { setSourceMarket, useSourceMarket, useSourceMarkets } from "../source-market";
import type { SourceMarket, SourceMarketCode } from "../source-market-schemas";
import { MarketBadge } from "./market-badge";

const NEXT_KEYS = new Set(["ArrowDown", "ArrowRight"]);
const PREVIOUS_KEYS = new Set(["ArrowUp", "ArrowLeft"]);

function MarketOption({
  market,
  checked,
  onPick,
  onKeyDown,
}: {
  market: SourceMarket;
  checked: boolean;
  onPick: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
}) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={checked}
      tabIndex={checked ? 0 : -1}
      data-code={market.code}
      onClick={onPick}
      onKeyDown={onKeyDown}
      className={cn(
        "flex min-h-16 items-center gap-3 rounded-lg py-2.5 pr-3.5 pl-2.5 text-left text-ink transition-colors duration-150 ease-out",
        checked
          ? "border-2 border-primary bg-surface"
          : "border border-divider bg-card hover-pointer:bg-surface",
      )}
    >
      <MarketBadge
        code={market.code}
        tone={market.badgeTone}
        className="size-11 rounded-md text-label"
      />
      <span className="flex min-w-0 flex-1 flex-col">
        <span className="text-body-sm font-semibold">{market.name}</span>
        <span className="text-caption text-muted">{market.description}</span>
      </span>
      {checked ? (
        <Icon name="checkCircle" className="text-primary" />
      ) : (
        <span
          aria-hidden="true"
          className="size-5.5 shrink-0 rounded-full border-2 border-border"
        />
      )}
    </button>
  );
}

function MarketChooser({ onDone }: { onDone: () => void }) {
  const current = useSourceMarket();
  const { data: markets = [] } = useSourceMarkets();
  const [draft, setDraft] = useState<SourceMarketCode>(current);
  const group = useRef<HTMLDivElement>(null);
  const chosen = markets.find((market) => market.code === draft);

  function move(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    const step = NEXT_KEYS.has(event.key) ? 1 : PREVIOUS_KEYS.has(event.key) ? -1 : 0;
    if (step === 0 || markets.length === 0) return;
    event.preventDefault();
    const next = markets[(index + step + markets.length) % markets.length];
    if (!next) return;
    setDraft(next.code);
    group.current?.querySelector<HTMLElement>(`[data-code="${next.code}"]`)?.focus();
  }

  return (
    <>
      <div
        ref={group}
        role="radiogroup"
        aria-label="Markets"
        className="grid grid-cols-1 gap-2 desktop:grid-cols-2 desktop:gap-3"
      >
        {markets.map((market, index) => (
          <MarketOption
            key={market.code}
            market={market}
            checked={market.code === draft}
            onPick={() => setDraft(market.code)}
            onKeyDown={(event) => move(event, index)}
          />
        ))}
      </div>
      <Button
        size="lg"
        radius="lg"
        fullWidth
        className="h-14 text-body font-bold"
        onClick={() => {
          setSourceMarket(draft);
          onDone();
        }}
      >
        {chosen ? `Shop ${chosen.name}` : "Shop"}
      </Button>
    </>
  );
}

/** "Choose a market": picking only sets a draft; "Shop <market>" commits it and closes. */
export function SourceMarketModal({ opened, onClose }: { opened: boolean; onClose: () => void }) {
  const currency = useShopCurrency();
  const noun = CURRENCY_NOUN[currency] ?? currency;

  return (
    <ResponsiveModal
      opened={opened}
      onClose={onClose}
      title="Choose a market"
      description={`Home shows products from this market. You still pay in ${noun}.`}
      size={760}
    >
      {/* Remounts per opening, so an uncommitted pick never survives a close. */}
      {opened ? <MarketChooser onDone={onClose} /> : null}
    </ResponsiveModal>
  );
}
