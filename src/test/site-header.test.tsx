import { screen, waitFor, within } from "@testing-library/react";
import { afterEach, describe, expect, it } from "vite-plus/test";
import { api } from "@/api/api";
import { authKeys } from "@/features/auth/query-keys";
import type { User } from "@/features/auth/schemas";
import { routeTree } from "@/routeTree.gen";
import { errorBody, installFakeAdapter } from "./fake-api";
import { createTestQueryClient, renderRouter } from "./render";

const customer: User = {
  id: "c1",
  phone: "+2348012345678",
  market: "NG",
  created_at: "2026-01-01T00:00:00Z",
};

// The tab bar (Account) and the guest hero card (Sign in) repeat these links outside the header.
async function header() {
  return within(await screen.findByRole("banner"));
}

function visit(path: string, session: User | null) {
  const queryClient = createTestQueryClient();
  queryClient.setQueryData(authKeys.session(), session);
  return renderRouter({ routeTree, initialPath: path, queryClient });
}

describe.each(["/", "/cart"])("header on %s", (path) => {
  it("links signed-in customers to their account instead of sign in", async () => {
    visit(path, customer);

    const bar = await header();
    const account = await bar.findByRole("link", { name: "Account" });
    expect(account.getAttribute("href")).toBe("/account");
    expect(bar.queryByRole("link", { name: "Sign in" })).toBeNull();
  });

  it("offers guests sign in", async () => {
    visit(path, null);

    const bar = await header();
    expect(await bar.findByRole("link", { name: "Sign in" })).toBeTruthy();
    expect(bar.queryByRole("link", { name: "Account" })).toBeNull();
  });
});

describe("header when the session check fails", () => {
  let fake: ReturnType<typeof installFakeAdapter>;

  afterEach(() => {
    fake.restore();
  });

  it("shows neither sign in nor account on a server error", async () => {
    fake = installFakeAdapter(api, {
      "auth/refresh": [{ status: 500, data: errorBody("internal", "Something broke") }],
    });
    const queryClient = createTestQueryClient();
    renderRouter({ routeTree, initialPath: "/", queryClient });

    await waitFor(() =>
      expect(queryClient.getQueryState(authKeys.session())?.status).toBe("error"),
    );

    const bar = await header();
    expect(bar.queryByRole("link", { name: "Sign in" })).toBeNull();
    expect(bar.queryByRole("link", { name: "Account" })).toBeNull();
  });
});
