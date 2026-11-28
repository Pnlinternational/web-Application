import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

// Placeholder until this page is built; Home links here.
export const Route = createFileRoute("/(shop)/categories/$slug")({
  head: () => ({ meta: [{ title: "Category — PNL Store" }] }),
  component: () => <PlaceholderPage title="Category" message="This category is coming soon." />,
});
