"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

/** Arms .reveal fade-up + .num[data-n] count-ups for the current page.
 *  Re-runs whenever the route changes. */
export function useReveals() {
  const pathname = usePathname();

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((el, i) => {
        gsap.fromTo(
          el,
          { autoAlpha: 0, y: 32 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 1.05,
            ease: "power3.out",
            delay: (i % 4) * 0.04,
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              once: true,
            },
          },
        );
      });

      gsap.utils.toArray<HTMLElement>(".num[data-n]").forEach((el) => {
        const nv = el.querySelector<HTMLElement>(".nv");
        if (!nv) return;
        const target = parseInt(el.dataset.n || "0", 10);
        const obj = { v: 0 };
        ScrollTrigger.create({
          trigger: el,
          start: "top 80%",
          once: true,
          onEnter: () => {
            gsap.to(obj, {
              v: target,
              duration: 1.6,
              ease: "power3.out",
              onUpdate: () => {
                nv.textContent = Math.round(obj.v).toString();
              },
            });
          },
        });
      });
    });

    // refresh once after mount so triggers calculate against new layout
    requestAnimationFrame(() => ScrollTrigger.refresh());

    return () => ctx.revert();
  }, [pathname]);
}
