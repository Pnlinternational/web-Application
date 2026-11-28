import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

// Placeholder until this page is built; Home links here.
export const Route = createFileRoute("/(shop)/paste-link")({
  head: () => ({ meta: [{ title: "Paste a link — PNL Store" }] }),
  component: () => (
    <PlaceholderPage
      title="Paste a link"
      message="Paste a product link from any store to get a price. This is coming soon."
    />
  ),
});
