"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { CONTENT, pick } from "../lib/content";
import { useLang } from "../lib/lang-context";

const ROUTES = [
  { href: "/protocols", key: "protocols" as const },
  { href: "/studio", key: "studio" as const },
  { href: "/medical", key: "medical" as const },
  { href: "/membership", key: "membership" as const },
  { href: "/journal", key: "journal" as const },
];

export default function Nav() {
  const { lang, setLang } = useLang();
  const pathname = usePathname();
  const [solid, setSolid] = useState(false);
  const [dark, setDark] = useState(true);

  useEffect(() => {
    const handler = () => {
      setSolid(window.scrollY > 40);
      const probe = window.scrollY + 80;
      const darkSecs = document.querySelectorAll<HTMLElement>(
        ".sec-dark, .page-hero, footer, #by-the-numbers, #membership, #protocols-list, .feat, .cta-block",
      );
      let onDark = false;
      darkSecs.forEach((el) => {
        const top = el.offsetTop;
        const bot = top + el.offsetHeight;
        if (probe >= top && probe < bot) onDark = true;
      });
      setDark(onDark);
    };
    handler();
    window.addEventListener("scroll", handler, { passive: true });
    window.addEventListener("resize", handler);
    return () => {
      window.removeEventListener("scroll", handler);
      window.removeEventListener("resize", handler);
    };
  }, [pathname]);

  return (
    <nav className={`top${solid ? " solid" : ""}${dark ? " dark" : ""}`}>
      <Link className="nv-mark" href="/">
        VAL<em>È</em>RE
      </Link>
      <ul className="nv-links">
        {ROUTES.map((r) => (
          <li key={r.href}>
            <Link
              href={r.href}
              className={pathname === r.href ? "active" : ""}
            >
              {pick(CONTENT.nav[r.key], lang)}
            </Link>
          </li>
        ))}
      </ul>
      <div className="nv-cta">
        <span className="lang-sw">
          <button
            type="button"
            className={lang === "en" ? "on" : ""}
            onClick={() => setLang("en")}
          >
            EN
          </button>
          <span className="sep">·</span>
          <button
            type="button"
            className={lang === "de" ? "on" : ""}
            onClick={() => setLang("de")}
          >
            DE
          </button>
        </span>
        <Link className="btn" href="/contact">
          {pick(CONTENT.nav.reserve, lang)}
        </Link>
      </div>
    </nav>
  );
}
