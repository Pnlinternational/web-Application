import { createRootRoute } from "@tanstack/react-router";
import { screen } from "@testing-library/react";
import { expect, it } from "vite-plus/test";
import { buildHomeSections } from "@/mocks/home";
import { renderRouter } from "@/test/render";
import type { HomeSection as Section } from "../schemas";
import { HomeSection } from "./home-section";

const sections = buildHomeSections({ market: "CN", marketName: "China", currency: "NGN" });

function sectionOfType(type: Section["type"], showAddToCart?: boolean) {
  const section = sections.find(
    (candidate) =>
      candidate.type === type &&
      (showAddToCart === undefined ||
        (candidate.type === "products" && candidate.showAddToCart === showAddToCart)),
  );
  if (!section) throw new Error(`No ${type} section in the mock data`);
  return section;
}

function renderSection(section: Section) {
  const routeTree = createRootRoute({ component: () => <HomeSection section={section} /> });
  return renderRouter({ routeTree, initialPath: "/" });
}

it("renders product sections as cards with prices formatted for the currency", async () => {
  renderSection(sectionOfType("products", true));

  expect(await screen.findAllByRole("article")).toHaveLength(5);
  expect(screen.getByText("₦39,000")).toBeTruthy();
  expect(screen.getAllByRole("button", { name: /^Add .+ to cart$/ })).toHaveLength(5);
});

it("hides Add to cart when the section turns it off", async () => {
  renderSection(sectionOfType("products", false));

  expect(await screen.findAllByRole("article")).toHaveLength(5);
  expect(screen.queryByRole("button", { name: /to cart$/ })).toBeNull();
});

it("renders category sections as category links", async () => {
  renderSection(sectionOfType("categories"));

  const phones = await screen.findByRole("link", { name: "Phones" });
  expect(phones.getAttribute("href")).toBe("/categories/phones");
  expect(screen.queryByRole("article")).toBeNull();
});

it("renders banner sections with a Shop now link each", async () => {
  renderSection(sectionOfType("banner"));

  expect(await screen.findAllByRole("link", { name: /^Shop now: / })).toHaveLength(3);
  expect(screen.getByRole("heading", { name: "Audio deals from China" })).toBeTruthy();
});
