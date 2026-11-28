import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

// Placeholder until this page is built; Home links here.
export const Route = createFileRoute("/(shop)/search/photo")({
  head: () => ({ meta: [{ title: "Search by photo — PNL Store" }] }),
  component: () => (
    <PlaceholderPage
      title="Search by photo"
      message="Send us a photo and our team will find it. This is coming soon."
    />
  ),
});
