"use client";
import Link from "next/link";
import { CONTENT, STUDIO, pick } from "../lib/content";
import { useLang } from "../lib/lang-context";
import { useReveals } from "../lib/use-reveals";
import PageHero from "../components/PageHero";

export default function StudioPage() {
  const { lang } = useLang();
  useReveals();

  return (
    <div data-route="studio">
      <PageHero
        eyebrow={pick(STUDIO.eyebrow, lang)}
        h1={[pick(STUDIO.h1[0], lang), pick(STUDIO.h1[1], lang), pick(STUDIO.h1[2], lang)]}
        sub={pick(STUDIO.sub, lang)}
      />

      {/* Architecture */}
      <section>
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(STUDIO.arch.eb, lang)}</span>
          </div>
          <div className="duo">
            <div className="ph img reveal">
              <div className="frame" />
              <div className="v">V</div>
              <div className="lbl">Atelier H. Külling, 2025</div>
            </div>
            <div className="reveal">
              <h2>
                <span>{pick(STUDIO.arch.h2a, lang)}</span>{" "}
                <em>{pick(STUDIO.arch.h2b, lang)}</em>
              </h2>
              <p>{pick(STUDIO.arch.p1, lang)}</p>
              <p>{pick(STUDIO.arch.p2, lang)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tour */}
      <section className="sec-dark">
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(STUDIO.tour.eb, lang)}</span>
          </div>
          <h2 className="ttl reveal">
            <span>{pick(STUDIO.tour.h2a, lang)}</span>{" "}
            <em>{pick(STUDIO.tour.h2b, lang)}</em>
          </h2>
          <div className="tour-grid">
            {STUDIO.tour.rooms.map((r, i) => (
              <div className="tour-cell reveal" key={i}>
                <div className="ix">{r.n}</div>
                <h3>{pick(r.h, lang)}</h3>
                <p>{pick(r.b, lang)}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Materials */}
      <section>
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(STUDIO.mat.eb, lang)}</span>
          </div>
          <h2 className="ttl reveal">
            <span>{pick(STUDIO.mat.h2a, lang)}</span>{" "}
            <em>{pick(STUDIO.mat.h2b, lang)}</em>
          </h2>
          <div className="tile-grid">
            {STUDIO.mat.items.map((m, i) => (
              <div className="tile reveal" key={i}>
                <div className="n">{m.n}</div>
                <div className="t">{pick(m.t, lang)}</div>
                <div className="b">{pick(m.b, lang)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Location */}
      <section
        id="location"
        style={{ background: "var(--sand)", color: "var(--earth)" }}
      >
        <div className="in-w">
          <div className="eb reveal" style={{ color: "var(--earth)" }}>
            <span>{pick(STUDIO.loc.eb, lang)}</span>
          </div>
          <div className="loc-grid">
            <div className="map reveal">
              <svg viewBox="0 0 400 300" preserveAspectRatio="none">
                <g
                  stroke="rgba(44,36,32,.35)"
                  fill="none"
                  strokeWidth=".5"
                >
                  <path d="M0 80 L 400 60" />
                  <path d="M0 140 L 400 120" />
                  <path d="M0 200 L 400 220" />
                  <path d="M120 0 L 90 300" />
                  <path d="M210 0 L 200 300" />
                  <path d="M310 0 L 330 300" />
                  <path
                    d="M0 240 L 400 240"
                    strokeWidth="1.2"
                    stroke="rgba(44,36,32,.55)"
                  />
                </g>
                <text
                  x="20"
                  y="280"
                  fontFamily="var(--serif)"
                  fontSize="13"
                  fontStyle="italic"
                  fill="rgba(44,36,32,.65)"
                >
                  Limmat
                </text>
                <text
                  x="280"
                  y="40"
                  fontFamily="var(--serif)"
                  fontSize="13"
                  fontStyle="italic"
                  fill="rgba(44,36,32,.65)"
                >
                  Hauptbahnhof
                </text>
                <text
                  x="200"
                  y="160"
                  fontFamily="var(--serif)"
                  fontSize="13"
                  fontStyle="italic"
                  fill="rgba(44,36,32,.65)"
                >
                  Bahnhofstrasse
                </text>
              </svg>
              <div className="pin" />
            </div>
            <div className="reveal">
              <h2>
                <span>{pick(STUDIO.loc.h2a, lang)}</span>{" "}
                <em>{pick(STUDIO.loc.h2b, lang)}</em>
              </h2>
              <p>{pick(STUDIO.loc.p, lang)}</p>
              <div className="meta-strip">
                {STUDIO.loc.meta.map((m, i) => (
                  <div key={i}>
                    <span>{pick(m.l, lang)}</span>
                    <strong>{pick(m.v, lang)}</strong>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 40 }}>
                <Link className="btn-p" href="/contact">
                  <span>{pick(CONTENT.nav.reserve, lang)}</span>
                  <span className="arr" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
