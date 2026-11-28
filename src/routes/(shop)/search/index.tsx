import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

// Placeholder until this page is built; Home links here.
export const Route = createFileRoute("/(shop)/search/")({
  head: () => ({ meta: [{ title: "Search — PNL Store" }] }),
  component: () => (
    <PlaceholderPage title="Search" message="Search across stores will be here soon." />
  ),
});
