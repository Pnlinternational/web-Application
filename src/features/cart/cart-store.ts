import { useSyncExternalStore } from "react";
import { z } from "zod";
import { createPersistedValue } from "@/lib/storage";
import { type CartItem, cartItemSchema, type CartOptions } from "./schemas";

// One cart for the whole app, kept in this browser (guests too).
// TODO(api): replace local add with the add-to-cart call and sync the server cart
const stored = createPersistedValue({
  key: "pnl.cart",
  version: 1,
  schema: z.array(cartItemSchema),
});
const listeners = new Set<() => void>();
// One array per change, so useSyncExternalStore sees a stable snapshot between writes.
let snapshot: readonly CartItem[] | null = null;

function read() {
  snapshot ??= stored.read() ?? [];
  return snapshot;
}

function write(items: readonly CartItem[]) {
  snapshot = items;
  stored.write([...items]);
  for (const listener of listeners) listener();
}

function subscribe(listener: () => void) {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

function sameOptions(a: CartOptions | undefined, b: CartOptions | undefined) {
  return a?.size === b?.size && a?.colour === b?.colour;
}

/** Same product with the same options adds to that line's quantity; otherwise a new line. */
export function mergeCartItem(items: readonly CartItem[], item: CartItem): CartItem[] {
  const index = items.findIndex(
    (existing) =>
      existing.productId === item.productId && sameOptions(existing.options, item.options),
  );
  if (index === -1) return [...items, item];
  return items.map((existing, i) =>
    i === index ? { ...existing, quantity: existing.quantity + item.quantity } : existing,
  );
}

/** Undoes mergeCartItem for one add: lowers that line's quantity, dropping it at zero. */
export function removeCartItem(items: readonly CartItem[], item: CartItem): CartItem[] {
  return items.flatMap((existing) => {
    const matches =
      existing.productId === item.productId && sameOptions(existing.options, item.options);
    if (!matches) return [existing];
    const quantity = existing.quantity - item.quantity;
    return quantity > 0 ? [{ ...existing, quantity }] : [];
  });
}

export const cartStore = {
  read,
  add(item: CartItem) {
    write(mergeCartItem(read(), item));
  },
  /** Rollback after a failed add; other adds made meanwhile stay. */
  undoAdd(item: CartItem) {
    write(removeCartItem(read(), item));
  },
  /** Tests: forget the in-memory copy so the next read comes from storage. */
  reload() {
    snapshot = null;
    for (const listener of listeners) listener();
  },
};

function countOf(items: readonly CartItem[]) {
  return items.reduce((total, item) => total + item.quantity, 0);
}

export function useCartItems() {
  return useSyncExternalStore(subscribe, read);
}

/** Total quantity across lines (header badges). */
export function useCartCount() {
  return useSyncExternalStore(subscribe, () => countOf(read()));
}
