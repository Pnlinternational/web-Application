import { Link } from "@tanstack/react-router";
import { LIGHT_ACTION, NAVY_ACTION } from "@/components/layout/shop-styles";
import { Arcs } from "@/features/account/components/arcs";
import { useSession } from "@/features/auth/queries";
import type { User } from "@/features/auth/schemas";
import { cn } from "@/lib/cn";
import { formatDate } from "@/lib/format";
import { useActiveOrder } from "../queries";
import type { ActiveOrder } from "../schemas";

function Promo() {
  return (
    <section
      aria-label="Promotion"
      className="relative flex min-h-50 flex-col items-start overflow-hidden rounded-2xl bg-primary p-6 text-primary-foreground"
    >
      <Arcs className="-top-12.5 -right-20" />
      <img
        src="/assets/parcels.svg"
        alt=""
        width={180}
        height={164}
        className="absolute right-2 -bottom-2 block"
      />
      <h2 className="relative max-w-90 pr-37.5 text-h2 font-bold">
        From the China warehouse to your door
      </h2>
      <Link to="/how-it-works" className={cn(LIGHT_ACTION, "relative mt-auto pt-0")}>
        See how it works
      </Link>
    </section>
  );
}

function stageClass(segment: number, stage: number) {
  if (segment < stage) return "bg-primary";
  if (segment === stage) return "bg-secondary";
  return "bg-divider";
}

function OrderTracker({ order }: { order: ActiveOrder }) {
  const segments = Array.from({ length: order.stageCount }, (_, index) => index + 1);
  return (
    <Link to="/account/orders" className="flex flex-col gap-3 rounded-2xl bg-card p-4.5 text-ink">
      <span className="text-caption text-muted">Active order</span>
      <span className="font-heading text-section font-semibold">{order.headline}</span>
      <span className="text-label font-normal text-muted">
        Estimated arrival {formatDate(order.estimatedArrival, "D MMM")}
      </span>
      <span
        role="img"
        aria-label={`Stage ${order.stage} of ${order.stageCount}`}
        className="mt-auto grid grid-cols-4 gap-1"
      >
        {segments.map((segment) => (
          <span
            key={segment}
            className={cn("h-1.5 rounded-full", stageClass(segment, order.stage))}
          />
        ))}
      </span>
      <span className="text-label text-primary">Track order</span>
    </Link>
  );
}

function GuestTrackCard() {
  return (
    <div className="flex flex-col gap-2.5 rounded-2xl bg-card p-4.5">
      <h2 className="text-section font-semibold">Track every order</h2>
      <p className="text-label font-normal text-muted">
        Sign in to see your orders, wallet and saved addresses.
      </p>
      <Link
        to="/login"
        search={{ redirect: "/" }}
        className={cn(NAVY_ACTION, "mt-auto h-11 font-bold")}
      >
        Sign in
      </Link>
    </div>
  );
}

function sideCard(user: User | null | undefined, order: ActiveOrder | null | undefined) {
  if (user === null) return <GuestTrackCard />;
  return user && order ? <OrderTracker order={order} /> : null;
}

/**
 * Navy promo next to the order tracker (signed in with an order) or the sign-in card (guest);
 * stacked on mobile. Without a side card the promo takes the full width.
 */
export function Hero() {
  const { data: user } = useSession();
  const { data: order } = useActiveOrder(user);
  const side = sideCard(user, order);
  return (
    <div
      className={cn(
        "grid grid-cols-1 gap-4",
        side && "desktop:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]",
      )}
    >
      <Promo />
      {side}
    </div>
  );
}
