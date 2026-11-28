import { beforeEach, expect, it } from "vite-plus/test";
import { cartStore, mergeCartItem, removeCartItem } from "./cart-store";
import type { CartItem } from "./schemas";

function line(overrides: Partial<CartItem> = {}): CartItem {
  return {
    productId: "cn-hot-sneakers",
    name: "Running sneakers",
    image: "/assets/products/sneaker.svg",
    store: "Taobao",
    unitPrice: { amount: 3_900_000, currency: "NGN" },
    currency: "NGN",
    market: "CN",
    options: { size: "42", colour: "Navy" },
    quantity: 1,
    ...overrides,
  };
}

beforeEach(() => {
  window.localStorage.clear();
  cartStore.reload();
});

it("adds to the quantity when the product and options match", () => {
  const items = mergeCartItem([line()], line());
  expect(items).toHaveLength(1);
  expect(items[0]?.quantity).toBe(2);
});

it("keeps a separate line when the options differ", () => {
  const items = mergeCartItem([line()], line({ options: { size: "43", colour: "Navy" } }));
  expect(items.map((item) => item.quantity)).toEqual([1, 1]);
});

it("undoing an add lowers the quantity and drops the line at zero", () => {
  expect(removeCartItem([line({ quantity: 2 })], line())[0]?.quantity).toBe(1);
  expect(removeCartItem([line()], line())).toEqual([]);
});

it("persists the cart in this browser", () => {
  cartStore.add(line());
  cartStore.reload();
  expect(cartStore.read()).toEqual([line()]);
});
