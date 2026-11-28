import { Modal } from "@hackert-ui/ui";
import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

interface ResponsiveModalProps {
  opened: boolean;
  onClose: () => void;
  title: string;
  /** Options sheet: the product summary is the visible heading, so the title is for screen readers. */
  hideTitle?: boolean;
  description?: ReactNode;
  /** Desktop width (hackert size or px). */
  size?: "sm" | "md" | number;
  children: ReactNode;
  className?: string;
}

/**
 * hackert Modal (native <dialog>: focus trap, Escape, backdrop click, focus back to the trigger),
 * shown as a bottom sheet with a grab handle under 900px and as a dialog near the top above
 * (Home design: 110px down). Utilities override the package's same-named component styles.
 */
export function ResponsiveModal({
  opened,
  onClose,
  title,
  hideTitle = false,
  description,
  size = 520,
  children,
  className,
}: ResponsiveModalProps) {
  return (
    <Modal.Root
      opened={opened}
      onClose={onClose}
      size={size}
      className={cn(
        "mx-0 mt-auto mb-0 max-h-[92dvh] w-full rounded-t-sheet rounded-b-none",
        "desktop:mx-auto desktop:mt-27.5 desktop:mb-auto desktop:w-[min(var(--hui-modal-width),calc(100%-2rem))] desktop:rounded-2xl",
        className,
      )}
    >
      <div
        aria-hidden="true"
        className="mx-auto mt-2.5 h-1 w-10 shrink-0 rounded-full bg-sheet-handle desktop:hidden"
      />
      <Modal.Header className="px-5 pt-3 pb-0 desktop:px-7 desktop:pt-7">
        <div className={cn("flex min-w-0 flex-1 flex-col gap-1", hideTitle && "sr-only")}>
          <Modal.Title className="text-bar-title text-ink">{title}</Modal.Title>
          {description ? (
            <Modal.Description className="text-label font-normal text-muted">
              {description}
            </Modal.Description>
          ) : null}
        </div>
        <Modal.CloseButton
          aria-label="Close"
          className="-mt-1.5 -mr-2.5 ml-auto size-11 rounded-sm text-muted"
        />
      </Modal.Header>
      <Modal.Body className="flex flex-col gap-4 px-5 pt-4 pb-6 text-body-sm desktop:px-7 desktop:pb-7">
        {children}
      </Modal.Body>
    </Modal.Root>
  );
}
