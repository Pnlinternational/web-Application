import { Link } from "@tanstack/react-router";
import { NAVY_ACTION } from "@/components/layout/shop-styles";
import { cn } from "@/lib/cn";

const COPY = {
  empty: {
    title: "Paste a link to get started",
    body: "Featured products will appear here. You can still price anything from any store.",
  },
  error: {
    title: "Home could not load",
    body: "The connection to PNL dropped. Your cart and orders are safe.",
  },
  offline: {
    title: "You are offline",
    body: "Connect to the internet to see prices and place orders.",
  },
} as const;

const ACTION = cn(NAVY_ACTION, "mt-3.5 h-13 px-6 text-body-sm");

/** Empty, error and offline states (HomeStates design). The cart is never touched here. */
export function HomeMessage({ kind, onRetry }: { kind: keyof typeof COPY; onRetry: () => void }) {
  const { title, body } = COPY[kind];
  return (
    <div
      role={kind === "empty" ? undefined : "alert"}
      className="flex min-h-130 flex-col items-center justify-center gap-2.5 px-4 py-6 text-center"
    >
      <img
        src="/assets/parcels.svg"
        alt=""
        width={180}
        height={164}
        className="box-content block rounded-sheet bg-primary p-3.5"
      />
      <h2 className="mt-3 text-h2">{title}</h2>
      <p className="max-w-95 text-body-sm text-muted">{body}</p>
      {kind === "empty" ? (
        <Link to="/paste-link" className={ACTION}>
          Paste a link
        </Link>
      ) : (
        <button type="button" onClick={onRetry} className={ACTION}>
          Try again
        </button>
      )}
    </div>
  );
}
