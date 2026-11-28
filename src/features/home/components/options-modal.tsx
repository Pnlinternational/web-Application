import { Button } from "@hackert-ui/ui";
import { useState } from "react";
import { ResponsiveModal } from "@/components/ui/responsive-modal";
import type { CartOptions } from "@/features/cart/schemas";
import { cartItemFrom, useAddToCart } from "@/features/cart/use-add-to-cart";
import type { SourceMarketCode } from "@/features/market/source-market-schemas";
import { formatPrice } from "@/features/market/market";
import { cn } from "@/lib/cn";
import type { HomeProduct } from "../schemas";
import { TILE_BG } from "../tones";
import { ProductImage } from "./product-image";

function ChipGroup({
  legend,
  values,
  selected,
  onSelect,
  columns,
}: {
  legend: string;
  values: readonly string[];
  selected: string | undefined;
  onSelect: (value: string) => void;
  columns?: boolean;
}) {
  return (
    <fieldset>
      <legend className="mb-2 text-label">{legend}</legend>
      <div className={cn("gap-2", columns ? "grid grid-cols-5" : "flex flex-wrap")}>
        {values.map((value) => {
          const on = value === selected;
          return (
            <button
              key={value}
              type="button"
              aria-pressed={on}
              onClick={() => onSelect(value)}
              className={cn(
                "h-11.5 min-w-11.5 rounded-sm px-3.5 text-label transition-colors duration-150 ease-out",
                on
                  ? "border-2 border-primary bg-tint text-primary"
                  : "border border-border bg-card font-medium text-ink hover-pointer:bg-surface",
              )}
            >
              {value}
            </button>
          );
        })}
      </div>
    </fieldset>
  );
}

function missingChoice(product: HomeProduct, options: CartOptions) {
  if (product.options?.sizes.length && !options.size) return "Choose a size";
  if (product.options?.colours.length && !options.colour) return "Choose a colour";
  return null;
}

function OptionsForm({
  product,
  market,
  onDone,
}: {
  product: HomeProduct;
  market: SourceMarketCode;
  onDone: () => void;
}) {
  // Kept while the sheet is open, so a failed add keeps the user's choices.
  const [options, setOptions] = useState<CartOptions>({});
  const { add, isPending } = useAddToCart({ onAdded: onDone });
  const missing = missingChoice(product, options);

  return (
    <>
      <div className="flex items-center gap-3.5">
        <div
          className={cn(
            "grid size-22 shrink-0 place-items-center overflow-hidden rounded-lg",
            TILE_BG[product.tone],
          )}
        >
          <ProductImage src={product.imageUrl} name={product.name} className="size-17" />
        </div>
        <div className="flex min-w-0 flex-1 flex-col">
          <span className="text-meta font-semibold text-muted">{product.store}</span>
          <span className="text-body font-medium text-ink">{product.name}</span>
          <span className="text-section-sm font-bold text-primary">
            {formatPrice(product.price)}
          </span>
          <span className="text-meta font-normal text-muted">Plus freight</span>
        </div>
      </div>
      {product.options?.sizes.length ? (
        <ChipGroup
          legend="Size"
          columns
          values={product.options.sizes}
          selected={options.size}
          onSelect={(size) => setOptions((current) => ({ ...current, size }))}
        />
      ) : null}
      {product.options?.colours.length ? (
        <ChipGroup
          legend="Colour"
          values={product.options.colours}
          selected={options.colour}
          onSelect={(colour) => setOptions((current) => ({ ...current, colour }))}
        />
      ) : null}
      <Button
        size="lg"
        radius="md"
        fullWidth
        disabled={missing !== null}
        loading={isPending}
        onClick={() => add(cartItemFrom(product, market, options))}
        className="h-14 text-body font-bold"
      >
        {missing ?? "Add to cart"}
      </Button>
    </>
  );
}

/** Size/colour picker before adding a product that has options. */
export function OptionsModal({
  product,
  market,
  opened,
  onClose,
}: {
  product: HomeProduct;
  market: SourceMarketCode;
  opened: boolean;
  onClose: () => void;
}) {
  return (
    <ResponsiveModal opened={opened} onClose={onClose} title="Choose options" hideTitle>
      {opened ? <OptionsForm product={product} market={market} onDone={onClose} /> : null}
    </ResponsiveModal>
  );
}
