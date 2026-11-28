import { Link } from "@tanstack/react-router";
import { FavouriteButton } from "@/features/favourites/components/favourite-button";
import type { Favourite } from "@/features/favourites/schemas";
import { formatPrice } from "@/features/market/market";
import { cn } from "@/lib/cn";
import type { HomeProduct } from "../schemas";
import { TILE_BG } from "../tones";
import { AddToCartButton } from "./add-to-cart-button";
import { ProductImage } from "./product-image";

function toFavourite(product: HomeProduct): Favourite {
  return {
    productId: product.id,
    slug: product.slug,
    name: product.name,
    store: product.store,
    price: product.price,
    imageUrl: product.imageUrl,
  };
}

// The heart and Add to cart are siblings of the link (a button can't sit inside a link).
export function HomeProductCard({
  product,
  size = "compact",
  showAddToCart = false,
}: {
  product: HomeProduct;
  size?: "large" | "compact";
  showAddToCart?: boolean;
}) {
  return (
    <article className="relative flex h-full flex-col overflow-hidden rounded-xl bg-card transition-shadow duration-200 ease-out hover-pointer:shadow-card-hover">
      <Link
        to="/products/$slug"
        params={{ slug: product.slug }}
        className="flex flex-col text-ink focus-visible:-outline-offset-2"
      >
        <div
          className={cn(
            "relative grid place-items-center",
            TILE_BG[product.tone],
            size === "large" ? "h-42.5" : "h-35",
          )}
        >
          <ProductImage src={product.imageUrl} name={product.name} className="w-1/2 max-w-30" />
          {product.discountPercent ? (
            <span className="absolute top-2 left-2 rounded-xs bg-danger px-2 py-0.75 text-meta font-bold text-danger-foreground">
              <span aria-hidden="true">-{product.discountPercent}%</span>
              <span className="sr-only">{product.discountPercent}% off</span>
            </span>
          ) : null}
        </div>
        <div className="flex flex-col gap-0.5 px-3 pt-2.5 pb-3">
          <span className="text-meta font-semibold text-muted">{product.store}</span>
          <span className="truncate text-label font-medium">{product.name}</span>
          <span className="mt-1 flex items-baseline gap-1.5">
            <span className="text-price text-primary">{formatPrice(product.price)}</span>
            {product.wasPrice ? (
              <s className="text-meta font-normal text-muted">
                <span className="sr-only">Was </span>
                {formatPrice(product.wasPrice)}
              </s>
            ) : null}
          </span>
          <span className="text-meta font-normal text-muted">Plus freight</span>
        </div>
      </Link>
      <FavouriteButton
        item={toFavourite(product)}
        tone="card"
        className="absolute top-0.5 right-0.5"
      />
      {showAddToCart ? (
        <div className="mt-auto px-3 pb-3">
          <AddToCartButton product={product} />
        </div>
      ) : null}
    </article>
  );
}
