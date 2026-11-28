import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

// Placeholder until this page is built; Home links here.
export const Route = createFileRoute("/(shop)/how-it-works")({
  head: () => ({ meta: [{ title: "How it works — PNL Store" }] }),
  component: () => (
    <PlaceholderPage
      title="How it works"
      message="How PNL gets your order from the China warehouse to your door."
    />
  ),
});
