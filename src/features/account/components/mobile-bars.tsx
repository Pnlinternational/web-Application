import { Link, type LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";
import { BackArrowIcon } from "@/components/icons/icon";

/** Sub-page bar under 900px: back to the parent page + title. */
export function MobileBackBar({
  title,
  backTo,
  action,
}: {
  title: string;
  backTo: LinkProps["to"];
  action?: ReactNode;
}) {
  return (
    <div className="flex items-center gap-1 bg-card px-3 pt-3 pb-2.5 desktop:hidden">
      <Link
        to={backTo}
        aria-label="Back"
        className="grid size-11 shrink-0 place-items-center rounded-full text-ink"
      >
        <BackArrowIcon />
      </Link>
      <h1 className="min-w-0 flex-1 truncate text-bar-title">{title}</h1>
      {action}
    </div>
  );
}
