import { Link } from "@tanstack/react-router";
import { NAVY_ACTION } from "@/components/layout/shop-styles";
import { ResponsiveModal } from "@/components/ui/responsive-modal";
import { cn } from "@/lib/cn";

// The photo search flow is out of scope; both actions go to its placeholder page.
export function PhotoSearchModal({ opened, onClose }: { opened: boolean; onClose: () => void }) {
  return (
    <ResponsiveModal
      opened={opened}
      onClose={onClose}
      title="Search by photo"
      description="Send a photo of what you want and our team will find it for you."
    >
      <Link
        to="/search/photo"
        className="hidden h-40 flex-col items-center justify-center gap-1.5 rounded-lg border-[1.5px] border-dashed border-border text-label font-normal text-muted desktop:flex"
      >
        <span className="text-body-sm font-semibold text-primary">
          Drop an image here, or choose a file
        </span>
        PNG or JPG
      </Link>
      <Link to="/search/photo" className={cn(NAVY_ACTION, "h-14 text-body desktop:hidden")}>
        Take a photo
      </Link>
      <Link
        to="/search/photo"
        className={cn(
          NAVY_ACTION,
          "h-14 bg-tint text-body text-primary hover-pointer:bg-tint-hover",
        )}
      >
        Choose from your device
      </Link>
    </ResponsiveModal>
  );
}
