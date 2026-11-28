import { screen, waitFor, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { toast } from "sonner";
import { afterEach, beforeAll, beforeEach, describe, expect, it, vi } from "vite-plus/test";
import { cartStore } from "@/features/cart/cart-store";
import type { User } from "@/features/auth/schemas";
import {
  customer,
  PRELOAD_TIMEOUT,
  preloadRouteChunks,
  ROUTE_TEST_TIMEOUT,
  SLOW,
  visitAccount,
} from "./account";

// Lets a test hold the sections load (to see the skeleton), fail it once, or fail adds.
const control = vi.hoisted(() => ({
  failSectionsOnce: false,
  failAdd: false,
  hold: null as Promise<void> | null,
}));

vi.mock("@/mocks/home", async (importOriginal) => {
  const actual = await importOriginal<typeof import("@/mocks/home")>();
  return {
    ...actual,
    loadHomeSections: async (params: Parameters<typeof actual.loadHomeSections>[0]) => {
      if (control.hold) await control.hold;
      if (control.failSectionsOnce) {
        control.failSectionsOnce = false;
        throw new Error("Mock sections failure");
      }
      return actual.loadHomeSections(params);
    },
    mockAddToCart: (item: Parameters<typeof actual.mockAddToCart>[0]) =>
      actual.mockAddToCart(item, { fail: control.failAdd }),
  };
});

vi.setConfig({ testTimeout: ROUTE_TEST_TIMEOUT });

function hold() {
  let release = () => {};
  control.hold = new Promise<void>((resolve) => {
    release = () => {
      control.hold = null;
      resolve();
    };
  });
  return release;
}

function visitHome(session: User | null = null) {
  window.localStorage.clear();
  cartStore.reload();
  return visitAccount("/", session);
}

async function header() {
  return within(await screen.findByRole("banner", {}, SLOW));
}

async function cartLabel(name: string) {
  return (await screen.findAllByRole("link", { name }, SLOW)).length > 0;
}

beforeAll(preloadRouteChunks, PRELOAD_TIMEOUT);

beforeEach(() => {
  control.failSectionsOnce = false;
  control.failAdd = false;
  control.hold = null;
});

afterEach(() => {
  toast.dismiss();
});

describe("loading and errors", () => {
  it("shows the skeleton until the sections arrive", async () => {
    const release = hold();
    visitHome();

    expect(await screen.findByText("Loading home", {}, SLOW)).toBeTruthy();
    expect(screen.queryByRole("heading", { name: "Hot deals" })).toBeNull();

    release();
    expect(await screen.findByRole("heading", { name: "Hot deals" }, SLOW)).toBeTruthy();
    expect(screen.queryByText("Loading home")).toBeNull();
  });

  it("retries after an error, showing the skeleton again", async () => {
    control.failSectionsOnce = true;
    const user = userEvent.setup();
    visitHome();

    expect(await screen.findByRole("heading", { name: "Home could not load" }, SLOW)).toBeTruthy();
    const release = hold();
    await user.click(screen.getByRole("button", { name: "Try again" }));

    expect(await screen.findByText("Loading home")).toBeTruthy();
    release();
    expect(await screen.findByRole("heading", { name: "Hot deals" }, SLOW)).toBeTruthy();
  });
});

describe("header", () => {
  it("shows guests Sign in and a bell without an unread count", async () => {
    visitHome(null);
    const bar = await header();

    expect(await bar.findByRole("link", { name: "Sign in" }, SLOW)).toBeTruthy();
    expect(bar.getAllByRole("link", { name: "Notifications" }).length).toBeGreaterThan(0);
    expect(bar.queryByRole("link", { name: /unread/ })).toBeNull();
  });

  it("shows signed-in customers their avatar and unread notifications", async () => {
    visitHome(customer);
    const bar = await header();

    expect(await bar.findByRole("link", { name: "Account" }, SLOW)).toBeTruthy();
    expect(
      (await bar.findAllByRole("link", { name: /Notifications, \d+ unread/ }, SLOW)).length,
    ).toBeGreaterThan(0);
    expect(bar.queryByRole("link", { name: "Sign in" })).toBeNull();
  });
});

describe("market", () => {
  it("remembers the chosen market and reloads Home for it", async () => {
    const user = userEvent.setup();
    visitHome();
    await screen.findByRole("heading", { name: "Hot deals" }, SLOW);

    await user.click(screen.getAllByRole("button", { name: "Market: China. Change market" })[0]!);
    const dialog = await screen.findByRole("dialog", { name: "Choose a market" });
    expect(within(dialog).getByText(/You still pay in naira/)).toBeTruthy();
    await user.click(within(dialog).getByRole("radio", { name: /United States/ }));
    await user.click(within(dialog).getByRole("button", { name: "Shop United States" }));

    expect(JSON.parse(window.localStorage.getItem("pnl.sourceMarket") ?? "null")).toEqual({
      v: 1,
      data: "US",
    });
    expect((await screen.findAllByText("United States store", {}, SLOW)).length).toBeGreaterThan(0);
    expect(
      screen.getAllByRole("button", { name: "Market: United States. Change market" }).length,
    ).toBeGreaterThan(0);
  });
});

describe("add to cart", () => {
  it("adds a product without options straight away", async () => {
    const user = userEvent.setup();
    visitHome();

    const [add] = await screen.findAllByRole(
      "button",
      { name: "Add Wireless headphones to cart" },
      SLOW,
    );
    await user.click(add!);

    expect(await cartLabel("Cart, 1 item")).toBe(true);
    expect(await screen.findByText("Added to cart")).toBeTruthy();
  });

  it("asks for options first and merges the same choice into one line", async () => {
    const user = userEvent.setup();
    visitHome();

    const [add] = await screen.findAllByRole(
      "button",
      { name: "Add Running sneakers to cart" },
      SLOW,
    );
    await user.click(add!);
    const dialog = await screen.findByRole("dialog", { name: "Choose options" });
    const submit = () => within(dialog).getByRole("button", { name: /Choose a|Add to cart/ });

    expect((submit() as HTMLButtonElement).disabled).toBe(true);
    await user.click(within(dialog).getByRole("button", { name: "42" }));
    expect(submit().textContent).toBe("Choose a colour");
    await user.click(within(dialog).getByRole("button", { name: "Navy" }));
    await user.click(submit());

    expect(await cartLabel("Cart, 1 item")).toBe(true);
    await waitFor(() =>
      expect(screen.queryByRole("dialog", { name: "Choose options" })).toBeNull(),
    );

    await user.click(add!);
    const again = await screen.findByRole("dialog", { name: "Choose options" });
    await user.click(within(again).getByRole("button", { name: "42" }));
    await user.click(within(again).getByRole("button", { name: "Navy" }));
    await user.click(within(again).getByRole("button", { name: "Add to cart" }));

    expect(await cartLabel("Cart, 2 items")).toBe(true);
    expect(cartStore.read()).toHaveLength(1);
  });

  it("rolls back a failed add, offers Retry and keeps the chosen options", async () => {
    control.failAdd = true;
    const user = userEvent.setup();
    visitHome();

    const [add] = await screen.findAllByRole(
      "button",
      { name: "Add Running sneakers to cart" },
      SLOW,
    );
    await user.click(add!);
    const dialog = await screen.findByRole("dialog", { name: "Choose options" });
    await user.click(within(dialog).getByRole("button", { name: "43" }));
    await user.click(within(dialog).getByRole("button", { name: "White" }));
    await user.click(within(dialog).getByRole("button", { name: "Add to cart" }));

    expect(await screen.findByText("Couldn't add to cart. Try again.")).toBeTruthy();
    expect(screen.getByRole("button", { name: "Retry" })).toBeTruthy();
    expect(await cartLabel("Cart, 0 items")).toBe(true);
    expect(cartStore.read()).toEqual([]);
    expect(within(dialog).getByRole("button", { name: "43" }).getAttribute("aria-pressed")).toBe(
      "true",
    );
  });
});
