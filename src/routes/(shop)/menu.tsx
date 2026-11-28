import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

// Placeholder until this page is built; Home links here.
export const Route = createFileRoute("/(shop)/menu")({
  head: () => ({ meta: [{ title: "Menu — PNL Store" }] }),
  component: () => <PlaceholderPage title="Menu" message="The full menu is coming soon." />,
});
