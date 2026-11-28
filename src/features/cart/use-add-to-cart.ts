import { useMutation } from "@tanstack/react-query";
import { useNavigate } from "@tanstack/react-router";
import { toast } from "sonner";
import { useForcedCartFailure } from "@/features/home/dev-flags";
import type { HomeProduct } from "@/features/home/schemas";
import type { SourceMarketCode } from "@/features/market/source-market-schemas";
import { mockAddToCart } from "@/mocks/home";
import { cartStore } from "./cart-store";
import type { CartItem, CartOptions } from "./schemas";

export function cartItemFrom(
  product: HomeProduct,
  market: SourceMarketCode,
  options?: CartOptions,
): CartItem {
  return {
    productId: product.id,
    name: product.name,
    image: product.imageUrl,
    store: product.store,
    unitPrice: product.price,
    currency: product.price.currency,
    market,
    options,
    quantity: 1,
  };
}

/**
 * Optimistic add: the count updates at once, the mock "server" confirms after a short delay,
 * and a failure takes the line back out. Each caller gets its own pending state, so a card's
 * button stays disabled only while its own add runs. `onAdded` also runs after a toast Retry.
 */
export function useAddToCart({ onAdded }: { onAdded?: () => void } = {}) {
  const navigate = useNavigate();
  const fail = useForcedCartFailure();

  const mutation = useMutation({
    // TODO(api): replace local add with the add-to-cart call and sync the server cart
    mutationFn: (item: CartItem) => mockAddToCart(item, { fail }),
    onMutate: (item) => cartStore.add(item),
    onError: (_error, item) => {
      cartStore.undoAdd(item);
      toast.error("Couldn't add to cart. Try again.", {
        action: { label: "Retry", onClick: () => mutation.mutate(item) },
      });
    },
    onSuccess: (item) => {
      onAdded?.();
      toast.success("Added to cart", {
        description: item.name,
        action: { label: "View cart", onClick: () => void navigate({ to: "/cart" }) },
      });
    },
    // Own toasts above; adds are user-driven, so no silent auto-retry.
    meta: { silent: true },
    retry: false,
  });

  return {
    add: mutation.mutate,
    isPending: mutation.isPending,
  };
}
