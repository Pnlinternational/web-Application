import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

// Placeholder until this page is built; Home links here.
export const Route = createFileRoute("/(shop)/categories/")({
  head: () => ({ meta: [{ title: "All categories — PNL Store" }] }),
  component: () => (
    <PlaceholderPage title="All categories" message="Browse every category here soon." />
  ),
});
