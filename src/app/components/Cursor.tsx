"use client";
import { useEffect } from "react";
import { gsap } from "gsap";

export default function Cursor() {
  useEffect(() => {
    if (!matchMedia("(hover:hover)").matches) return;

    const cur = document.createElement("div");
    cur.className = "cursor";
    document.body.appendChild(cur);

    const xTo = gsap.quickTo(cur, "left", { duration: 0.35, ease: "power3" });
    const yTo = gsap.quickTo(cur, "top", { duration: 0.35, ease: "power3" });

    const onMove = (e: MouseEvent) => {
      cur.classList.add("on");
      xTo(e.clientX);
      yTo(e.clientY);
    };
    const onLeave = () => cur.classList.remove("on");

    window.addEventListener("mousemove", onMove);
    window.addEventListener("mouseleave", onLeave);

    const bigSel = "a, button, .prot-row, .tile, .stat, [data-cursor]";
    const enter = () => cur.classList.add("big");
    const leave = () => cur.classList.remove("big");
    const targets = document.querySelectorAll<HTMLElement>(bigSel);
    targets.forEach((el) => {
      el.addEventListener("mouseenter", enter);
      el.addEventListener("mouseleave", leave);
    });

    return () => {
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
      targets.forEach((el) => {
        el.removeEventListener("mouseenter", enter);
        el.removeEventListener("mouseleave", leave);
      });
      cur.remove();
    };
  }, []);

  return null;
}
