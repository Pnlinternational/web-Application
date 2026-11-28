import { createFileRoute } from "@tanstack/react-router";
import { HomePage } from "@/features/home/components/home-page";

export const Route = createFileRoute("/(shop)/")({
  head: () => ({ meta: [{ title: "PNL — Shop global stores, pay in naira or cedis" }] }),
  component: HomePage,
});
