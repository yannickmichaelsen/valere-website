"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import Nav from "./Nav";
import Footer from "./Footer";
import Cursor from "./Cursor";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** Renders Nav, Footer, Cursor, and the top scroll-progress bar around children.
 *  The scroll progress is wired with ScrollTrigger and re-armed on route change. */
export default function SiteChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const prog = document.getElementById("vl-prog");
    if (!prog) return;
    const trigger = ScrollTrigger.create({
      start: 0,
      end: "max",
      onUpdate: (self) => {
        prog.style.width = `${(self.progress * 100).toFixed(2)}%`;
      },
    });
    requestAnimationFrame(() => ScrollTrigger.refresh());
    return () => trigger.kill();
  }, [pathname]);

  // Scroll to top on route change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior });
  }, [pathname]);

  return (
    <>
      <div className="prog" id="vl-prog" />
      <Nav />
      <Cursor />
      {children}
      <Footer />
    </>
  );
}
