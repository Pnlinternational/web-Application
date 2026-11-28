import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/icons/icon";

const TAB =
  "group flex flex-col items-center justify-center gap-0.75 text-meta text-muted data-[status=active]:font-bold data-[status=active]:text-primary";

/** Fixed bottom navigation under 900px (shop pages, Account overview and guest screens). */
export function MobileTabBar() {
  return (
    <nav
      aria-label="Main"
      className="sticky bottom-0 z-10 grid h-18 grid-cols-4 rounded-t-2xl bg-card px-2 pt-1.5 pb-2.5 shadow-tab-bar desktop:hidden"
    >
      <Link to="/" activeOptions={{ exact: true }} className={TAB}>
        <img
          src="/assets/pnl-logo.png"
          alt=""
          width={22}
          height={27}
          className="block opacity-70 grayscale group-data-[status=active]:opacity-100 group-data-[status=active]:grayscale-0"
        />
        Home
      </Link>
      <Link to="/categories" className={TAB}>
        <Icon name="grid" />
        Categories
      </Link>
      <Link to="/account/orders" className={TAB}>
        <Icon name="box" />
        Orders
      </Link>
      <Link to="/account" activeOptions={{ exact: true }} className={TAB}>
        <Icon name="person" />
        Account
      </Link>
    </nav>
  );
}
