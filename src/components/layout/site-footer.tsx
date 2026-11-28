import { Link } from "@tanstack/react-router";
import { useSession } from "@/features/auth/queries";
import { marketLabel, useMarket } from "@/features/market/market";

const FOOTER_LINK = "rounded-xs text-on-primary-muted hover-pointer:text-primary-foreground";

/** Desktop shop footer (Home design): blurb, Help, Legal and the shopper's country. */
export function SiteFooter() {
  const { data: user } = useSession();
  const country = useMarket(user);

  return (
    <footer className="hidden bg-footer text-on-primary-muted desktop:block">
      <div className="mx-auto flex w-full max-w-320 gap-12 px-10 py-10 text-label leading-5.5 font-normal">
        <div className="flex flex-1 flex-col gap-2.5">
          <div className="flex items-center gap-2.5 text-primary-foreground">
            <img src="/assets/pnl-logo.png" alt="" width={28} height={34} className="block" />
            <span className="font-heading text-section font-bold">PNL</span>
          </div>
          <p className="max-w-80">
            Shop Chinese and global stores, pay in cedis or naira, and track every order to your
            door.
          </p>
        </div>
        <nav aria-label="Help" className="flex flex-col gap-1.5">
          <span className="font-semibold text-primary-foreground">Help</span>
          <Link to="/help" className={FOOTER_LINK}>
            Help and FAQs
          </Link>
          <Link to="/help" className={FOOTER_LINK}>
            Live chat
          </Link>
          <Link to="/account/tickets" className={FOOTER_LINK}>
            Support tickets
          </Link>
        </nav>
        <nav aria-label="Legal" className="flex flex-col gap-1.5">
          <span className="font-semibold text-primary-foreground">Legal</span>
          <Link to="/terms" className={FOOTER_LINK}>
            Terms of Service
          </Link>
          <Link to="/privacy" className={FOOTER_LINK}>
            Privacy Policy
          </Link>
        </nav>
        <div className="flex flex-col gap-1.5">
          <span className="font-semibold text-primary-foreground">Shopping from</span>
          <span>{marketLabel(country)}</span>
        </div>
      </div>
    </footer>
  );
}
