import { useState } from "react";
import { cartItemFrom, useAddToCart } from "@/features/cart/use-add-to-cart";
import { useSourceMarket } from "@/features/market/source-market";
import type { HomeProduct } from "../schemas";
import { OptionsModal } from "./options-modal";

/** Products with options open the options sheet; the rest add straight away. */
export function AddToCartButton({ product }: { product: HomeProduct }) {
  const market = useSourceMarket();
  const { add, isPending } = useAddToCart();
  const [optionsOpen, setOptionsOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        aria-label={`Add ${product.name} to cart`}
        aria-haspopup={product.hasOptions ? "dialog" : undefined}
        aria-busy={isPending || undefined}
        disabled={isPending}
        onClick={() =>
          product.hasOptions ? setOptionsOpen(true) : add(cartItemFrom(product, market))
        }
        className="h-11 w-full rounded-sm bg-tint text-label font-medium text-primary transition-[background-color,color,transform] duration-150 ease-out hover-pointer:bg-primary hover-pointer:text-primary-foreground active:scale-[0.97] active:bg-primary-hover active:text-primary-foreground disabled:opacity-60"
      >
        Add to cart
      </button>
      {product.hasOptions ? (
        <OptionsModal
          product={product}
          market={market}
          opened={optionsOpen}
          onClose={() => setOptionsOpen(false)}
        />
      ) : null}
    </>
  );
}
