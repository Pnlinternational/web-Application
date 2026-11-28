import { Link } from "@tanstack/react-router";
import { ChevronRightIcon } from "@/components/icons/icon";
import type { HomeSection as Section } from "../schemas";
import { SectionBody } from "./section-renderers";

export function HomeSection({ section }: { section: Section }) {
  return (
    <section aria-labelledby={`section-${section.id}`} className="flex flex-col gap-2.5">
      <div className="flex items-center justify-between gap-3">
        <h2 id={`section-${section.id}`} className="text-bar-title font-medium">
          {section.title}
        </h2>
        <Link
          to={section.viewAllHref}
          aria-label={`View all ${section.title}`}
          className="inline-flex h-11 shrink-0 items-center gap-0.5 rounded-xs text-label text-primary"
        >
          View all
          <ChevronRightIcon />
        </Link>
      </div>
      <SectionBody section={section} />
    </section>
  );
}
