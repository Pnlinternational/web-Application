import { z } from "zod";
import { moneySchema } from "@/lib/schemas";

// Shaped like the API responses we expect for Home, so the real endpoints can parseResponse()
// with these. Until then src/mocks/home.ts produces them.

/** Tile background behind product, category and banner art (design tint names). */
export const tileToneSchema = z.enum(["blue", "rose", "sand", "mint"]);
export type TileTone = z.infer<typeof tileToneSchema>;

export const homeProductSchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  /** Source store, e.g. "Taobao". */
  store: z.string(),
  price: moneySchema,
  wasPrice: moneySchema.optional(),
  /** Whole percent off, e.g. 22 for "-22%". */
  discountPercent: z.number().int().positive().optional(),
  imageUrl: z.string(),
  tone: tileToneSchema,
  /** True when a size/colour must be chosen before adding to cart. */
  hasOptions: z.boolean(),
  options: z.object({ sizes: z.array(z.string()), colours: z.array(z.string()) }).optional(),
});
export type HomeProduct = z.infer<typeof homeProductSchema>;

export const homeCategorySchema = z.object({
  id: z.string(),
  slug: z.string(),
  name: z.string(),
  imageUrl: z.string(),
  tone: tileToneSchema,
});
export type HomeCategory = z.infer<typeof homeCategorySchema>;

export const homeBannerSchema = z.object({
  id: z.string(),
  title: z.string(),
  imageUrl: z.string(),
  tone: tileToneSchema,
});
export type HomeBanner = z.infer<typeof homeBannerSchema>;

const sectionBase = {
  id: z.string(),
  title: z.string(),
  viewAllHref: z.string(),
};

export const homeSectionSchema = z.discriminatedUnion("type", [
  z.object({
    ...sectionBase,
    type: z.literal("products"),
    items: z.array(homeProductSchema),
    showAddToCart: z.boolean().optional(),
    /** large: Hot deals cards (taller tile); compact: everything else. */
    cardSize: z.enum(["large", "compact"]).optional(),
  }),
  z.object({ ...sectionBase, type: z.literal("categories"), items: z.array(homeCategorySchema) }),
  z.object({ ...sectionBase, type: z.literal("banner"), items: z.array(homeBannerSchema) }),
]);
export type HomeSection = z.infer<typeof homeSectionSchema>;
export type HomeSectionType = HomeSection["type"];

export const activeOrderSchema = z.object({
  id: z.string(),
  /** 1–4 on the tracker bar. */
  stage: z.number().int().min(1).max(4),
  stageCount: z.literal(4),
  headline: z.string(),
  estimatedArrival: z.iso.date(),
});
export type ActiveOrder = z.infer<typeof activeOrderSchema>;
