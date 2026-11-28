import { Link } from "@tanstack/react-router";
import { Icon } from "@/components/icons/icon";
import { ICON_BUTTON } from "@/components/layout/shop-styles";
import { cn } from "@/lib/cn";
import { useCartCount } from "../cart-store";

/** Header cart with a count badge; works for guests too (the cart lives in this browser). */
export function CartLink({ className }: { className?: string }) {
  const count = useCartCount();

  return (
    <Link
      to="/cart"
      aria-label={count === 1 ? "Cart, 1 item" : `Cart, ${count} items`}
      className={cn(ICON_BUTTON, className)}
    >
      <Icon name="cart" />
      {count > 0 ? (
        <span
          aria-hidden="true"
          className="absolute top-1 right-0.5 h-4.5 min-w-4.5 rounded-full bg-danger px-1 text-center text-badge text-danger-foreground"
        >
          {count > 99 ? "99+" : count}
        </span>
      ) : null}
    </Link>
  );
}
