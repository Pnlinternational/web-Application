import { useState } from "react";
import { cn } from "@/lib/cn";

/** Product art; if it fails to load, a neutral tile with the name instead of a broken image. */
export function ProductImage({
  src,
  name,
  className,
}: {
  src: string;
  name: string;
  className?: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <span className="grid size-full place-items-center bg-disabled p-3 text-center text-meta text-muted">
        {name}
      </span>
    );
  }
  return (
    <img
      src={src}
      alt=""
      loading="lazy"
      onError={() => setFailed(true)}
      className={cn("block aspect-square", className)}
    />
  );
}
