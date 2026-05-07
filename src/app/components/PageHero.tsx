"use client";
import { useEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

type Props = {
  eyebrow: string;
  /** Three lines for the H1; the middle line gets italic + sand color via <em>. */
  h1: [string, string, string];
  sub: string;
};

/** Standard sub-page hero with split-word reveal + parallax bg. */
export default function PageHero({ eyebrow, h1, sub }: Props) {
  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.1 });
      tl.from(".page-hero-eyebrow", {
        opacity: 0,
        y: 12,
        duration: 0.9,
        ease: "power3.out",
      });
      tl.from(
        ".page-hero h1 .w span",
        {
          yPercent: 110,
          duration: 1.05,
          ease: "expo.out",
          stagger: 0.12,
        },
        "-=0.5",
      );
      tl.fromTo(
        ".page-hero-sub",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        "-=0.6",
      );

      gsap.to(".page-hero .grain", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: ".page-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".page-hero .page-hero-bg", {
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: ".page-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <section className="page-hero">
      <div className="page-hero-bg" />
      <div className="grain" />
      <div className="page-hero-inner">
        <div className="page-hero-eyebrow">
          <span>{eyebrow}</span>
        </div>
        <h1>
          <span className="w">
            <span>{h1[0]}</span>
          </span>{" "}
          <span className="w">
            <em>
              <span style={{ display: "inline-block" }}>{h1[1]}</span>
            </em>
          </span>{" "}
          <span className="w">
            <span>{h1[2]}</span>
          </span>
        </h1>
        <p className="page-hero-sub">{sub}</p>
      </div>
    </section>
  );
}
