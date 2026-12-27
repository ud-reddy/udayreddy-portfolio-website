import { useLayoutEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import { Navigation } from "@/components/Navigation";
import { Footer } from "@/components/Footer";

export const PortfolioLayout = () => {
  const { pathname } = useLocation();

  useLayoutEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: "instant" });
  }, [pathname]);

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navigation />
      <main className={`flex-1 ${pathname === "/" ? "" : "pt-16 lg:pt-20"}`}>
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};