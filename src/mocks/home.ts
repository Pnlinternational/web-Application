import { mockLatency } from "@/features/account/mock-backend";
import type { CartItem } from "@/features/cart/schemas";
import type {
  ActiveOrder,
  HomeBanner,
  HomeCategory,
  HomeProduct,
  HomeSection,
  TileTone,
} from "@/features/home/schemas";
import type { SourceMarketCode } from "@/features/market/source-market-schemas";
import {
  convertMoney,
  createStaticRatesProvider,
  type CurrencyCode,
  type Money,
} from "@/lib/currency";
import { MOCK_SOURCE_MARKETS } from "./markets";

// Home sample data from the design canvas (WebHome renderVals). The hooks in features/home and
// features/cart are the only callers; swapping them to the API removes this file.

const IMAGE = {
  sneaker: "/assets/products/sneaker.svg",
  headphones: "/assets/products/headphones.svg",
  watch: "/assets/products/watch.svg",
  backpack: "/assets/products/backpack.svg",
  phone: "/assets/products/phone.svg",
  lamp: "/assets/products/lamp.svg",
  perfume: "/assets/products/perfume.svg",
  sunglasses: "/assets/products/sunglasses.svg",
} as const;

type ImageKey = keyof typeof IMAGE;

// Design prices are naira; other currencies get a rough mock rate (GHS ≈ NGN / 100).
const MOCK_RATES = createStaticRatesProvider("NGN", { GHS: 0.01 });

function naira(major: number): Money {
  return { amount: major * 100, currency: "NGN" };
}

const OPTIONS: Partial<Record<ImageKey, { sizes: string[]; colours: string[] }>> = {
  sneaker: { sizes: ["40", "41", "42", "43", "44"], colours: ["Navy", "White", "Black"] },
  watch: { sizes: ["40 mm", "44 mm"], colours: ["Black", "Silver"] },
  backpack: { sizes: ["20 L", "30 L"], colours: ["Navy", "Grey"] },
  phone: { sizes: ["128 GB", "256 GB"], colours: ["Black", "Blue"] },
};

interface ProductSeed {
  key: string;
  name: string;
  store: string;
  price: number;
  image: ImageKey;
  tone: TileTone;
  was?: number;
}

const HOT_DEALS: ProductSeed[] = [
  {
    key: "hot-sneakers",
    name: "Running sneakers",
    store: "Taobao",
    price: 39_000,
    image: "sneaker",
    tone: "blue",
    was: 50_000,
  },
  {
    key: "hot-headphones",
    name: "Wireless headphones",
    store: "AliExpress",
    price: 36_900,
    image: "headphones",
    tone: "rose",
    was: 45_000,
  },
  {
    key: "hot-watch",
    name: "Smart watch",
    store: "Amazon",
    price: 27_300,
    image: "watch",
    tone: "sand",
    was: 35_000,
  },
  {
    key: "hot-sunglasses",
    name: "Polarised sunglasses",
    store: "AliExpress",
    price: 8_100,
    image: "sunglasses",
    tone: "mint",
    was: 9_800,
  },
  {
    key: "hot-lamp",
    name: "Desk lamp",
    store: "Pinduoduo",
    price: 12_600,
    image: "lamp",
    tone: "blue",
    was: 14_800,
  },
];

const TRENDING: ProductSeed[] = [
  {
    key: "trend-backpack",
    name: "Travel backpack",
    store: "Amazon",
    price: 22_400,
    image: "backpack",
    tone: "mint",
  },
  {
    key: "trend-phone",
    name: "Smartphone",
    store: "1688",
    price: 185_000,
    image: "phone",
    tone: "blue",
  },
  {
    key: "trend-lamp",
    name: "Desk lamp",
    store: "Pinduoduo",
    price: 14_800,
    image: "lamp",
    tone: "sand",
  },
  {
    key: "trend-perfume",
    name: "Eau de parfum",
    store: "Taobao",
    price: 31_200,
    image: "perfume",
    tone: "rose",
  },
  {
    key: "trend-headphones",
    name: "Wireless headphones",
    store: "AliExpress",
    price: 45_000,
    image: "headphones",
    tone: "blue",
  },
];

const TOP_PICKS: ProductSeed[] = [
  {
    key: "pick-sunglasses",
    name: "Polarised sunglasses",
    store: "AliExpress",
    price: 9_800,
    image: "sunglasses",
    tone: "sand",
  },
  {
    key: "pick-perfume",
    name: "Eau de parfum",
    store: "Taobao",
    price: 31_200,
    image: "perfume",
    tone: "rose",
  },
  {
    key: "pick-watch",
    name: "Smart watch",
    store: "Amazon",
    price: 34_500,
    image: "watch",
    tone: "blue",
  },
  {
    key: "pick-sneakers",
    name: "Running sneakers",
    store: "Taobao",
    price: 42_000,
    image: "sneaker",
    tone: "mint",
  },
  {
    key: "pick-backpack",
    name: "Travel backpack",
    store: "Amazon",
    price: 22_400,
    image: "backpack",
    tone: "sand",
  },
];

const CATEGORIES: [string, ImageKey, TileTone][] = [
  ["Phones", "phone", "blue"],
  ["Fashion", "sneaker", "rose"],
  ["Beauty", "perfume", "sand"],
  ["Home", "lamp", "mint"],
  ["Bags", "backpack", "rose"],
  ["Audio", "headphones", "blue"],
  ["Watches", "watch", "sand"],
  ["Eyewear", "sunglasses", "mint"],
];

const BANNERS: [string, string, ImageKey, TileTone][] = [
  ["audio-deals", "Audio deals from {market}", "headphones", "rose"],
  ["smart-watches", "New in smart watches", "watch", "sand"],
  ["sneaker-drops", "Fresh sneaker drops", "sneaker", "blue"],
];

interface MarketContext {
  market: SourceMarketCode;
  marketName: string;
  currency: CurrencyCode;
}

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-");
}

function product(seed: ProductSeed, context: MarketContext): HomeProduct {
  const price = convertMoney(naira(seed.price), context.currency, MOCK_RATES);
  const options = OPTIONS[seed.image];
  const discount = seed.was ? Math.round((1 - seed.price / seed.was) * 100) : undefined;
  return {
    id: `${context.market.toLowerCase()}-${seed.key}`,
    slug: `${slugify(seed.name)}-${context.market.toLowerCase()}`,
    name: seed.name,
    // China keeps the design's stores; other markets reuse the products under their own name.
    store: context.market === "CN" ? seed.store : `${context.marketName} store`,
    price,
    wasPrice: seed.was ? convertMoney(naira(seed.was), context.currency, MOCK_RATES) : undefined,
    discountPercent: discount,
    imageUrl: IMAGE[seed.image],
    tone: seed.tone,
    hasOptions: options !== undefined,
    options,
  };
}

export function mockCategories(): HomeCategory[] {
  return CATEGORIES.map(([name, image, tone]) => ({
    id: slugify(name),
    slug: slugify(name),
    name,
    imageUrl: IMAGE[image],
    tone,
  }));
}

function banners(context: MarketContext): HomeBanner[] {
  return BANNERS.map(([id, title, image, tone]) => ({
    id,
    title: title.replace("{market}", context.marketName),
    imageUrl: IMAGE[image],
    tone,
  }));
}

export function buildHomeSections(context: MarketContext): HomeSection[] {
  const toProduct = (seed: ProductSeed) => product(seed, context);
  return [
    {
      id: "hot-deals",
      title: "Hot deals",
      type: "products",
      viewAllHref: "/collections/hot-deals",
      cardSize: "large",
      showAddToCart: true,
      items: HOT_DEALS.map(toProduct),
    },
    {
      id: "top-categories",
      title: "Top categories",
      type: "categories",
      viewAllHref: "/categories",
      items: mockCategories(),
    },
    {
      id: "trending",
      title: "Trending items",
      type: "products",
      viewAllHref: "/collections/trending",
      showAddToCart: true,
      items: TRENDING.map(toProduct),
    },
    {
      id: "deals-for-you",
      title: "Deals for you",
      type: "banner",
      viewAllHref: "/collections/deals-for-you",
      items: banners(context),
    },
    {
      id: "top-picks",
      title: "Top picks",
      type: "products",
      viewAllHref: "/collections/top-picks",
      showAddToCart: false,
      items: TOP_PICKS.map(toProduct),
    },
  ];
}

export async function loadHomeSections(params: {
  market: SourceMarketCode;
  currency: CurrencyCode;
}): Promise<HomeSection[]> {
  await mockLatency();
  const marketName =
    MOCK_SOURCE_MARKETS.find((market) => market.code === params.market)?.name ?? params.market;
  return buildHomeSections({ ...params, marketName });
}

export async function loadCategories() {
  await mockLatency();
  return mockCategories();
}

/** Every signed-in sample account has one order in transshipment (design hero card). */
export async function loadActiveOrder(): Promise<ActiveOrder | null> {
  await mockLatency();
  return {
    id: "PNL-10482",
    stage: 3,
    stageCount: 4,
    headline: "Your order is in transshipment",
    estimatedArrival: "2026-12-18",
  };
}

export class MockAddToCartError extends Error {
  override readonly name = "MockAddToCartError";
}

/** Pretends to send the line to a server cart. `fail` comes from the dev toggle. */
export async function mockAddToCart(item: CartItem, { fail = false } = {}) {
  await mockLatency();
  if (fail) throw new MockAddToCartError(`Mock add to cart failed for ${item.productId}`);
  return item;
}
