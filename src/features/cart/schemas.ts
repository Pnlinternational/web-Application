import { z } from "zod";
import { sourceMarketCodeSchema } from "@/features/market/source-market-schemas";
import { moneySchema } from "@/lib/schemas";

export const cartOptionsSchema = z.object({
  size: z.string().optional(),
  colour: z.string().optional(),
});
export type CartOptions = z.infer<typeof cartOptionsSchema>;

export const cartItemSchema = z.object({
  productId: z.string(),
  name: z.string(),
  image: z.string(),
  store: z.string(),
  unitPrice: moneySchema,
  currency: z.string().length(3),
  /** Open question: can one cart mix markets? Stored per item and not blocked for now. */
  market: sourceMarketCodeSchema,
  options: cartOptionsSchema.optional(),
  quantity: z.number().int().positive(),
});
export type CartItem = z.infer<typeof cartItemSchema>;
