import { z } from "zod";

// A source market is where products are bought (China, US…), not the shopper's country
// (`Market` in lib/phone.ts, which sets the currency).
export const sourceMarketCodeSchema = z.enum(["CN", "US", "GB", "EU", "TR", "JP"]);
export type SourceMarketCode = z.infer<typeof sourceMarketCodeSchema>;

export const sourceMarketSchema = z.object({
  code: sourceMarketCodeSchema,
  name: z.string(),
  /** "Taobao, 1688, Pinduoduo and AliExpress" */
  description: z.string(),
  /** Code badge colours from the design: rose (red ink), blue (navy ink), sand (brown ink). */
  badgeTone: z.enum(["rose", "blue", "sand"]),
});
export type SourceMarket = z.infer<typeof sourceMarketSchema>;
