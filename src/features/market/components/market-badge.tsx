import { cn } from "@/lib/cn";
import type { SourceMarket } from "../source-market-schemas";

const TONE: Record<SourceMarket["badgeTone"], string> = {
  rose: "bg-tile-rose text-danger-ink",
  blue: "bg-tile-blue text-primary",
  sand: "bg-tile-sand text-sand-ink",
};

/** Market code tile ("CN"); decorative, the market name is always next to it. */
export function MarketBadge({
  code,
  tone,
  className,
}: {
  code: string;
  tone: SourceMarket["badgeTone"];
  className?: string;
}) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "grid shrink-0 place-items-center font-bold tracking-wide",
        TONE[tone],
        className,
      )}
    >
      {code}
    </span>
  );
}
