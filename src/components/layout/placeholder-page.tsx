import { Link } from "@tanstack/react-router";
import { EmptyState } from "@/components/ui/empty-state";
import { cn } from "@/lib/cn";
import { NAVY_ACTION } from "./shop-styles";

/** Shop pages linked from Home that aren't built yet (search, categories, paste a link…). */
export function PlaceholderPage({ title, message }: { title: string; message: string }) {
  return (
    <div className="flex flex-col gap-4">
      <h1 className="text-page-title">{title}</h1>
      <EmptyState
        title="Coming soon"
        message={message}
        action={
          <Link to="/" className={cn(NAVY_ACTION, "h-12 px-6")}>
            Back to home
          </Link>
        }
      />
    </div>
  );
}
