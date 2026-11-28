import { createFileRoute, Outlet } from "@tanstack/react-router";
import { NotFound } from "@/components/errors/not-found";
import { MobileTabBar } from "@/components/layout/mobile-tab-bar";
import { ShopHeader } from "@/components/layout/shop-header";
import { SiteFooter } from "@/components/layout/site-footer";
import { FavouritesSync } from "@/features/favourites/components/favourites-sync";

export const Route = createFileRoute("/(shop)")({
  component: ShopLayout,
  notFoundComponent: () => <NotFound homeTo="/" homeLabel="Back to home" />,
});

function ShopLayout() {
  return (
    <div className="flex min-h-dvh flex-col bg-surface">
      <FavouritesSync />
      <ShopHeader />
      <main className="mx-auto w-full max-w-320 flex-1 px-4 pt-5 pb-8 desktop:px-10">
        <Outlet />
      </main>
      <SiteFooter />
      <MobileTabBar />
    </div>
  );
}
