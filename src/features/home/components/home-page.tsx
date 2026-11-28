import { StaleNote } from "@/components/ui/stale-note";
import { useHomeView } from "../use-home-view";
import { Hero } from "./hero";
import { HomeMessage } from "./home-message";
import { HomeSection } from "./home-section";
import { HomeSkeleton } from "./home-skeleton";

export function HomePage() {
  const { view, retry } = useHomeView();

  if (view.state === "loading") return <HomeSkeleton />;
  if (view.state !== "content") return <HomeMessage kind={view.state} onRetry={retry} />;

  return (
    <div className="flex flex-col gap-7">
      <h1 className="sr-only">PNL home</h1>
      <StaleNote refetchFailed={false} />
      <Hero />
      {view.sections.map((section) => (
        <HomeSection key={section.id} section={section} />
      ))}
    </div>
  );
}
