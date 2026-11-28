import { Link } from "@tanstack/react-router";
import type { ComponentType } from "react";
import { LIGHT_ACTION } from "@/components/layout/shop-styles";
import { cn } from "@/lib/cn";
import type { HomeSection, HomeSectionType } from "../schemas";
import { TILE_BG } from "../tones";
import { HomeProductCard } from "./home-product-card";

type SectionOf<T extends HomeSectionType> = Extract<HomeSection, { type: T }>;

// Mobile rails scroll inside themselves (bleeding into the page gutter); desktop is a grid.
const RAIL =
  "-mx-4 flex gap-3 overflow-x-auto px-4 [scrollbar-width:none] desktop:mx-0 desktop:grid desktop:gap-4 desktop:overflow-visible desktop:px-0";

export function ProductRail({ section }: { section: SectionOf<"products"> }) {
  const large = section.cardSize === "large";
  return (
    <ul className={cn(RAIL, "desktop:grid-cols-5")}>
      {section.items.map((product) => (
        <li key={product.id} className={cn("shrink-0 desktop:w-auto", large ? "w-49" : "w-39")}>
          <HomeProductCard
            product={product}
            size={large ? "large" : "compact"}
            showAddToCart={section.showAddToCart ?? false}
          />
        </li>
      ))}
    </ul>
  );
}

export function CategoryGrid({ section }: { section: SectionOf<"categories"> }) {
  return (
    <ul className="grid grid-cols-4 gap-x-3 gap-y-4 desktop:grid-cols-8">
      {section.items.map((category) => (
        <li key={category.id} className="min-w-0">
          <Link
            to="/categories/$slug"
            params={{ slug: category.slug }}
            className="flex flex-col items-center gap-2 rounded-2xl text-center text-caption font-medium text-ink"
          >
            <span
              className={cn(
                "grid h-20 w-full place-items-center rounded-2xl",
                TILE_BG[category.tone],
              )}
            >
              <img src={category.imageUrl} alt="" width={48} height={48} className="block" />
            </span>
            {category.name}
          </Link>
        </li>
      ))}
    </ul>
  );
}

export function BannerRail({ section }: { section: SectionOf<"banner"> }) {
  return (
    <ul className={cn(RAIL, "snap-x snap-mandatory scroll-px-4 desktop:grid-cols-3")}>
      {section.items.map((banner) => (
        <li key={banner.id} className="w-75 shrink-0 snap-start desktop:w-auto">
          <article
            className={cn(
              "relative flex h-40 flex-col items-start overflow-hidden rounded-2xl p-4.5",
              TILE_BG[banner.tone],
            )}
          >
            <img
              src={banner.imageUrl}
              alt=""
              width={112}
              height={112}
              className="absolute right-3 bottom-4 block"
            />
            <h3 className="relative w-42.5 text-card-title text-ink">{banner.title}</h3>
            <Link
              to="/collections/$slug"
              params={{ slug: banner.id }}
              aria-label={`Shop now: ${banner.title}`}
              className={cn(LIGHT_ACTION, "relative mt-auto")}
            >
              Shop now
            </Link>
          </article>
        </li>
      ))}
    </ul>
  );
}

/**
 * One renderer per section type (Strategy): a new type is one entry here, not another branch.
 * The cast is safe because each entry only ever receives sections of its own type.
 */
export const SECTION_RENDERERS = {
  products: ProductRail,
  categories: CategoryGrid,
  banner: BannerRail,
} satisfies { [T in HomeSectionType]: ComponentType<{ section: SectionOf<T> }> };

export function SectionBody({ section }: { section: HomeSection }) {
  const Renderer = SECTION_RENDERERS[section.type] as ComponentType<{ section: HomeSection }>;
  return <Renderer section={section} />;
}
