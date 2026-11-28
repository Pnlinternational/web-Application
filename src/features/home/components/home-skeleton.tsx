import { Skeleton } from "@hackert-ui/ui";

const CARDS = ["a", "b", "c", "d", "e"];

/**
 * Same boxes as the loaded page (hero, section title, Hot deals cards at their real size), so
 * nothing jumps when content arrives. hackert stops the pulse under reduced motion.
 */
export function HomeSkeleton() {
  return (
    <div aria-busy="true" className="flex flex-col gap-5">
      <span role="status" className="sr-only">
        Loading home
      </span>
      <div className="grid grid-cols-1 gap-4 desktop:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]">
        <Skeleton radius="2xl" className="h-50" />
        <Skeleton radius="2xl" className="hidden h-50 desktop:block" />
      </div>
      <Skeleton radius="xs" className="h-5.5 w-40" />
      <div className="-mx-4 flex gap-3 overflow-hidden px-4 desktop:mx-0 desktop:grid desktop:grid-cols-5 desktop:gap-4 desktop:px-0">
        {CARDS.map((key) => (
          <Skeleton key={key} radius="xl" className="h-82.5 w-49 shrink-0 desktop:w-auto" />
        ))}
      </div>
    </div>
  );
}
