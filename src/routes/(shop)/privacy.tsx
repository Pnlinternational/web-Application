import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

// Placeholder until this page is built; Home links here.
export const Route = createFileRoute("/(shop)/privacy")({
  head: () => ({ meta: [{ title: "Privacy Policy — PNL Store" }] }),
  component: () => (
    <PlaceholderPage title="Privacy Policy" message="Our privacy policy will be published here." />
  ),
});
