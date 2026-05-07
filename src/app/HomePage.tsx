"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { CONTENT, pick } from "./lib/content";
import { useLang } from "./lib/lang-context";
import { useReveals } from "./lib/use-reveals";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function HomePage() {
  const { lang } = useLang();
  const rootRef = useRef<HTMLDivElement>(null);
  useReveals();

  useEffect(() => {
    const ctx = gsap.context(() => {
      /* HERO timeline */
      const heroTl = gsap.timeline({ delay: 0.1 });
      heroTl.from(".page-hero-eyebrow", {
        opacity: 0,
        y: 12,
        duration: 0.9,
        ease: "power3.out",
      });
      heroTl.from(
        ".page-hero h1 .w span",
        {
          yPercent: 110,
          duration: 1.05,
          ease: "expo.out",
          stagger: 0.12,
        },
        "-=0.5",
      );
      heroTl.fromTo(
        ".page-hero-sub",
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 1, ease: "power3.out" },
        "-=0.6",
      );
      heroTl.fromTo(
        ".hero-cta",
        { opacity: 0, y: 14 },
        { opacity: 1, y: 0, duration: 0.85, ease: "power3.out" },
        "-=0.65",
      );
      heroTl.from(
        ".hero-side > *",
        { opacity: 0, y: 14, stagger: 0.08, duration: 0.7, ease: "power3.out" },
        "-=0.7",
      );

      /* Hero parallax */
      gsap.to(".grain", {
        yPercent: 12,
        ease: "none",
        scrollTrigger: {
          trigger: ".home-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
      gsap.to(".page-hero-bg", {
        scale: 1.06,
        ease: "none",
        scrollTrigger: {
          trigger: ".home-hero",
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });

      /* Marquee infinite */
      const track = document.querySelector<HTMLElement>(".marq-track");
      if (track) {
        const total = track.scrollWidth / 2;
        gsap.to(track, {
          x: -total,
          duration: 40,
          ease: "none",
          repeat: -1,
        });
      }

      /* Membership content gentle parallax */
      gsap.to("#membership .mem-in", {
        y: -40,
        ease: "none",
        scrollTrigger: {
          trigger: "#membership",
          start: "top bottom",
          end: "bottom top",
          scrub: 0.5,
        },
      });

      /* Studio image subtle parallax */
      gsap.fromTo(
        ".studio-vis",
        { yPercent: 6 },
        {
          yPercent: -6,
          ease: "none",
          scrollTrigger: {
            trigger: ".studio-grid",
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        },
      );

      /* Physician portrait scale-out */
      gsap.fromTo(
        ".phys-img",
        { scale: 1.04 },
        {
          scale: 1,
          ease: "none",
          scrollTrigger: {
            trigger: "#physician",
            start: "top bottom",
            end: "bottom top",
            scrub: 0.6,
          },
        },
      );
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef}>
      {/* HERO */}
      <section className="page-hero home-hero" id="top">
        <div className="page-hero-bg" />
        <div className="grain" />
        <div className="home-hero-inner">
          <div>
            <div className="page-hero-eyebrow">
              <span>{pick(CONTENT.hero.eyebrow, lang)}</span>
            </div>
            <h1>
              <span className="w">
                <span>{pick(CONTENT.hero.h1[0], lang)}</span>
              </span>{" "}
              <span className="w">
                <em>
                  <span style={{ display: "inline-block" }}>
                    {pick(CONTENT.hero.h1[1], lang)}
                  </span>
                </em>
              </span>{" "}
              <span className="w">
                <span>{pick(CONTENT.hero.h1[2], lang)}</span>
              </span>
            </h1>
            <p className="page-hero-sub">{pick(CONTENT.hero.sub, lang)}</p>
            <div className="hero-cta">
              <Link className="btn-p lite" href="/contact">
                <span>{pick(CONTENT.hero.ctaReserve, lang)}</span>
                <span className="arr" />
              </Link>
              <Link className="btn-t on-dark" href="/protocols">
                <span>{pick(CONTENT.hero.ctaProtocols, lang)}</span>
                <span className="arr" />
              </Link>
            </div>
          </div>
          <div className="hero-side">
            <div className="tag">{pick(CONTENT.hero.sideTag, lang)}</div>
            <p>{pick(CONTENT.hero.sideBody, lang)}</p>
            <div className="stats">
              {CONTENT.hero.sideStats.map((s, i) => (
                <div key={i}>
                  <span>{pick(s.label, lang)}</span>
                  <strong>{s.value}</strong>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="scroll-cue">
          <span>{pick(CONTENT.hero.scroll, lang)}</span>
        </div>
      </section>

      {/* MARQUEE */}
      <div className="marq">
        <div className="marq-track">
          <span>{pick(CONTENT.marquee, lang)} ·</span>
          <span>{pick(CONTENT.marquee, lang)} ·</span>
          <span>{pick(CONTENT.marquee, lang)} ·</span>
          <span>{pick(CONTENT.marquee, lang)} ·</span>
        </div>
      </div>

      {/* ESSENCE */}
      <section id="essence">
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(CONTENT.essence.eb, lang)}</span>
          </div>
          <div className="ess">
            <div className="ess-left">
              <h2 className="reveal">
                <span>{pick(CONTENT.essence.h2.a1, lang)}</span>{" "}
                <em>{pick(CONTENT.essence.h2.a2, lang)}</em>
                <br />
                <span>{pick(CONTENT.essence.h2.b1, lang)}</span>{" "}
                <em>{pick(CONTENT.essence.h2.b2, lang)}</em>
              </h2>
            </div>
            <div className="ess-right reveal">
              <p>{pick(CONTENT.essence.p1, lang)}</p>
              <p>{pick(CONTENT.essence.p2, lang)}</p>
              <p>{pick(CONTENT.essence.p3, lang)}</p>
              <div className="meta-strip">
                {CONTENT.essence.meta.map((m, i) => (
                  <div key={i}>
                    <span>{pick(m.label, lang)}</span>
                    <strong>{pick(m.value, lang)}</strong>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PROTOCOLS PREVIEW */}
      <section id="protocols-pv" className="sec-dark">
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(CONTENT.protocols.eb, lang)}</span>
          </div>
          <h2 className="ttl reveal">
            <span>{pick(CONTENT.protocols.h2a, lang)}</span>{" "}
            <em>{pick(CONTENT.protocols.h2b, lang)}</em>
          </h2>
          <p className="sub reveal">{pick(CONTENT.protocols.sub, lang)}</p>

          <div className="prot">
            {CONTENT.protocols.list.map((p, i) => (
              <Link key={i} className="prot-row reveal" href="/protocols">
                <div className="p-num">{p.n}</div>
                <div className="p-name">
                  <em>{pick(p.name, lang)}</em>
                </div>
                <div className="p-desc">{pick(p.desc, lang)}</div>
                <div className="p-meta">
                  <span className="p-time">{p.time}</span>
                  <span className="p-price">{p.price}</span>
                </div>
              </Link>
            ))}
          </div>
          <div
            style={{
              marginTop: 48,
              display: "flex",
              justifyContent: "flex-end",
            }}
          >
            <Link className="btn-t on-dark" href="/protocols">
              <span>{pick(CONTENT.protocols.cta, lang)}</span>
              <span className="arr" />
            </Link>
          </div>
        </div>
      </section>

      {/* STUDIO PREVIEW */}
      <section id="studio-pv">
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(CONTENT.studio.eb, lang)}</span>
          </div>
          <h2 className="ttl reveal">
            <span>{pick(CONTENT.studio.h2a, lang)}</span>{" "}
            <em>{pick(CONTENT.studio.h2b, lang)}</em>
          </h2>
          <div className="studio-grid">
            <div className="studio-vis reveal">
              <div className="frame" />
              <div className="label">
                <span>{pick(CONTENT.studio.label, lang)}</span>
                <small>{pick(CONTENT.studio.cap, lang)}</small>
              </div>
            </div>
            <div className="studio-txt reveal">
              <h2>
                <span>{pick(CONTENT.studio.ha, lang)}</span>{" "}
                <em>{pick(CONTENT.studio.hb, lang)}</em>
              </h2>
              <p>{pick(CONTENT.studio.p1, lang)}</p>
              <p>{pick(CONTENT.studio.p2, lang)}</p>
              <div className="studio-feat">
                {CONTENT.studio.feats.map((f, i) => (
                  <div className="sf" key={i}>
                    <div className="sf-n">{f.n}</div>
                    <div>
                      <div className="sf-t">{pick(f.title, lang)}</div>
                      <div className="sf-d">{pick(f.body, lang)}</div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* NUMBERS */}
      <section id="by-the-numbers">
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(CONTENT.numbers.eb, lang)}</span>
          </div>
          <h2 className="ttl reveal">
            <span>{pick(CONTENT.numbers.h2a, lang)}</span>{" "}
            <em>{pick(CONTENT.numbers.h2b, lang)}</em>
          </h2>
          <div className="stats-grid">
            {CONTENT.numbers.stats.map((s, i) => (
              <div className="stat reveal" key={i}>
                <div className="lbl">{pick(s.label, lang)}</div>
                <div className="num" data-n={String(s.n)}>
                  <span className="nv">0</span>
                  {s.suffix && <>{s.suffix}</>}
                  {s.sup && <sup>{s.sup}</sup>}
                </div>
                <div className="dsc">{pick(s.desc, lang)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* JOURNEY */}
      <section id="journey">
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(CONTENT.journey.eb, lang)}</span>
          </div>
          <h2 className="ttl reveal">
            <span>{pick(CONTENT.journey.h2a, lang)}</span>{" "}
            <em>{pick(CONTENT.journey.h2b, lang)}</em>
          </h2>
          <p className="sub reveal">{pick(CONTENT.journey.sub, lang)}</p>

          <div className="journey">
            {CONTENT.journey.rows.map((r, i) => (
              <div className="j-row reveal" key={i}>
                <div className="j-n">{r.n}</div>
                <div className="j-body">
                  <h3>{pick(r.h, lang)}</h3>
                  <p>{pick(r.b, lang)}</p>
                  <div className="j-time">{r.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PHYSICIAN */}
      <section id="physician" className="sec-dark">
        <div className="in-w">
          <div className="phys">
            <div className="phys-img reveal">
              <div className="cap">{pick(CONTENT.physician.cap, lang)}</div>
            </div>
            <div className="phys-txt">
              <div className="eb reveal" style={{ color: "var(--copper)" }}>
                <span>{pick(CONTENT.physician.eb, lang)}</span>
              </div>
              <div className="mark-q reveal">&ldquo;</div>
              <div className="q reveal">{pick(CONTENT.physician.quote, lang)}</div>
              <div className="phys-attr reveal">
                <div>
                  <div className="name">{CONTENT.physician.name}</div>
                  <div className="role">{pick(CONTENT.physician.role, lang)}</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* PILLARS */}
      <section id="pillars">
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(CONTENT.pillars.eb, lang)}</span>
          </div>
          <h2 className="ttl reveal">
            <span>{pick(CONTENT.pillars.h2a, lang)}</span>{" "}
            <em>{pick(CONTENT.pillars.h2b, lang)}</em>
          </h2>
          <p className="sub reveal">{pick(CONTENT.pillars.sub, lang)}</p>

          <div className="tile-grid">
            {CONTENT.pillars.items.map((p, i) => (
              <div className="tile reveal" key={i}>
                <div className="n">{p.n}</div>
                <div className="t">{pick(p.title, lang)}</div>
                <div className="b">{pick(p.body, lang)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MEMBERSHIP CTA */}
      <section id="membership">
        <div className="mem-in">
          <div className="eb reveal">
            <span>{pick(CONTENT.membership.eb, lang)}</span>
          </div>
          <h2 className="reveal">
            <span>{pick(CONTENT.membership.h2a, lang)}</span>{" "}
            <em>{pick(CONTENT.membership.h2b, lang)}</em>
            <br />
            <span>{pick(CONTENT.membership.h2c, lang)}</span>{" "}
            <em>{pick(CONTENT.membership.h2d, lang)}</em>
          </h2>
          <p className="reveal">{pick(CONTENT.membership.p, lang)}</p>
          <div className="mem-cta reveal">
            <Link
              className="btn-p"
              href="/membership"
              style={{ background: "var(--earth)" }}
            >
              <span>{pick(CONTENT.membership.cta1, lang)}</span>
              <span className="arr" />
            </Link>
            <Link
              className="btn-p"
              href="/contact"
              style={{
                background: "transparent",
                border: ".5px solid var(--stone)",
              }}
            >
              <span>{pick(CONTENT.membership.cta2, lang)}</span>
              <span className="arr" />
            </Link>
          </div>
          <div className="mem-meta reveal">
            {CONTENT.membership.meta.map((m, i) => (
              <div key={i}>
                <span>{pick(m.label, lang)}</span>
                <strong>{pick(m.value, lang)}</strong>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
