import { Link, useLocation } from "@tanstack/react-router";
import { Icon, StrokeIcon } from "@/components/icons/icon";
import { Avatar } from "@/components/ui/avatar";
import { useProfile } from "@/features/account/queries";
import { useSession } from "@/features/auth/queries";
import type { User } from "@/features/auth/schemas";
import { CartLink } from "@/features/cart/components/cart-link";
import { MarketPill } from "@/features/market/components/market-pill";
import { NotificationBell } from "@/features/notifications/components/notification-bell";
import { SearchBar } from "@/features/search/components/search-bar";
import { cn } from "@/lib/cn";
import { CategoryBar } from "./category-bar";
import { ICON_BUTTON, NAVY_ACTION } from "./shop-styles";

function PasteLink({ className }: { className?: string }) {
  return (
    <Link to="/paste-link" className={cn(NAVY_ACTION, "h-12", className)}>
      <StrokeIcon name="link" size={18} />
      Paste a link
    </Link>
  );
}

/** Signed in: bell with the unread dot. Guest: plain bell (no dot); the route asks them to sign in. */
function Bell({ user }: { user: User | null | undefined }) {
  if (user) return <NotificationBell user={user} />;
  return (
    <Link to="/account/notifications" aria-label="Notifications" className={ICON_BUTTON}>
      <Icon name="bell" />
    </Link>
  );
}

function AccountAvatar({ user }: { user: User }) {
  const { data: profile } = useProfile(user);
  return (
    <Link to="/account" aria-label="Account" className="ml-1.5 rounded-full">
      <Avatar name={profile?.name} className="size-10 text-label" />
    </Link>
  );
}

function SignInLink() {
  const location = useLocation();
  return (
    <Link
      to="/login"
      search={{ redirect: location.href }}
      className="ml-1.5 inline-flex h-11 items-center rounded-md border border-border px-4 text-label text-ink transition-colors duration-150 ease-out hover-pointer:bg-surface"
    >
      Sign in
    </Link>
  );
}

// undefined: the session check is pending or failed; claim neither signed in nor out.
function AccountSlot({ user }: { user: User | null | undefined }) {
  if (user === undefined) return <span aria-hidden="true" className="ml-1.5 size-10" />;
  return user ? <AccountAvatar user={user} /> : <SignInLink />;
}

function MobileHeader({ user }: { user: User | null | undefined }) {
  return (
    <div className="flex flex-col gap-2.5 px-4 pt-3 pb-3.5 desktop:hidden">
      <div className="flex h-12 items-center gap-1.5">
        <Link to="/menu" aria-label="Open menu" className={cn(ICON_BUTTON, "-ml-2.5")}>
          <StrokeIcon name="menu" />
        </Link>
        <Link to="/" aria-label="PNL home" className="shrink-0 rounded-xs">
          <img src="/assets/pnl-logo.png" alt="" width={30} height={37} className="block" />
        </Link>
        <MarketPill />
        <div className="flex-1" />
        <Bell user={user} />
        <CartLink className="-mr-2" />
      </div>
      <SearchBar />
      <PasteLink className="w-full" />
    </div>
  );
}

function DesktopHeader({ user }: { user: User | null | undefined }) {
  return (
    <div className="mx-auto hidden h-19 w-full max-w-320 items-center gap-4 px-10 desktop:flex">
      <Link to="/" className="flex shrink-0 items-center gap-2.5 rounded-xs text-ink">
        <img src="/assets/pnl-logo.png" alt="" width={32} height={39} className="block" />
        <span className="font-heading text-bar-title font-bold">PNL</span>
      </Link>
      <MarketPill />
      <SearchBar className="max-w-150" />
      <PasteLink />
      <div className="flex-1" />
      <nav aria-label="Account" className="flex shrink-0 items-center gap-1">
        <Link to="/account/orders" aria-label="Orders" className={ICON_BUTTON}>
          <Icon name="box" />
        </Link>
        <Link to="/account/favourites" aria-label="Favourites" className={ICON_BUTTON}>
          <Icon name="heart" />
        </Link>
        <Bell user={user} />
        <CartLink />
        <AccountSlot user={user} />
      </nav>
    </div>
  );
}

/** Shop header from the Home design: mobile (under 900px) and desktop rows + category bar. */
export function ShopHeader() {
  const { data: user } = useSession();

  return (
    <header className="rounded-b-2xl bg-card">
      <MobileHeader user={user} />
      <DesktopHeader user={user} />
      <CategoryBar />
    </header>
  );
}
