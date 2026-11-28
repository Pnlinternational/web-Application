import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { Icon, StrokeIcon } from "@/components/icons/icon";
import { cn } from "@/lib/cn";
import { PhotoSearchModal } from "./photo-search-modal";

/**
 * The bar is a link to the search page; the camera is a sibling button (never nested), so
 * opening photo search can't also trigger search.
 */
export function SearchBar({ className }: { className?: string }) {
  const [photoOpen, setPhotoOpen] = useState(false);

  return (
    <div className={cn("relative min-w-0 flex-1", className)}>
      <Link
        to="/search"
        className="flex h-12.5 items-center gap-2.5 rounded-lg bg-tint pr-14 pl-4 text-body-sm text-muted"
      >
        <StrokeIcon name="search" size={20} className="shrink-0 text-primary" />
        <span className="truncate whitespace-nowrap">Search products</span>
      </Link>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label="Search by photo"
        onClick={() => setPhotoOpen(true)}
        className="absolute top-0.75 right-0.75 grid size-11 place-items-center rounded-sm text-primary transition-colors duration-150 ease-out hover-pointer:bg-tint-hover"
      >
        <Icon name="camera" size={22} />
      </button>
      <PhotoSearchModal opened={photoOpen} onClose={() => setPhotoOpen(false)} />
    </div>
  );
}
