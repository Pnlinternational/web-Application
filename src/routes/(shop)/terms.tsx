import { createFileRoute } from "@tanstack/react-router";
import { PlaceholderPage } from "@/components/layout/placeholder-page";

// Placeholder until this page is built; Home links here.
export const Route = createFileRoute("/(shop)/terms")({
  head: () => ({ meta: [{ title: "Terms of Service — PNL Store" }] }),
  component: () => (
    <PlaceholderPage
      title="Terms of Service"
      message="Our terms of service will be published here."
    />
  ),
});
