import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

// Placeholder until this page is built; Home links here.
export const Route = createFileRoute("/(shop)/collections/$slug")({
  head: () => ({ meta: [{ title: "Collection — PNL Store" }] }),
  component: () => <PlaceholderPage title="Collection" message="This collection is coming soon." />,
});
