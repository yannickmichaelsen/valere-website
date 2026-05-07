"use client";
import { JOURNAL, pick } from "../lib/content";
import { useLang } from "../lib/lang-context";
import { useReveals } from "../lib/use-reveals";
import PageHero from "../components/PageHero";

export default function JournalPage() {
  const { lang } = useLang();
  useReveals();

  return (
    <div data-route="journal">
      <PageHero
        eyebrow={pick(JOURNAL.eyebrow, lang)}
        h1={[
          pick(JOURNAL.h1[0], lang),
          pick(JOURNAL.h1[1], lang),
          pick(JOURNAL.h1[2], lang),
        ]}
        sub={pick(JOURNAL.sub, lang)}
      />

      {/* Featured */}
      <section className="feat">
        <div className="ph reveal">
          <div className="frame" />
          <div className="v">P</div>
          <div className="lbl">{pick(JOURNAL.feat.cap, lang)}</div>
        </div>
        <div className="reveal">
          <div className="cat">{pick(JOURNAL.feat.cat, lang)}</div>
          <h2>
            <span>{pick(JOURNAL.feat.title, lang)}</span>
          </h2>
          <p>{pick(JOURNAL.feat.desc, lang)}</p>
          <div className="meta">{pick(JOURNAL.feat.dt, lang)}</div>
          <div style={{ marginTop: 32 }}>
            <a className="btn-t on-dark" href="#">
              <span>{pick(JOURNAL.read, lang)}</span>
              <span className="arr" />
            </a>
          </div>
        </div>
      </section>

      {/* Grid of notes */}
      <section>
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(JOURNAL.list.eb, lang)}</span>
          </div>
          <h2 className="ttl reveal">
            <span>{pick(JOURNAL.list.h2a, lang)}</span>{" "}
            <em>{pick(JOURNAL.list.h2b, lang)}</em>
          </h2>

          <div className="j-grid">
            {JOURNAL.notes.map((n, i) => (
              <a
                key={i}
                className="j-card reveal"
                href="#"
                onClick={(e) => e.preventDefault()}
              >
                <div className="j-cat">{pick(n.cat, lang)}</div>
                <div className="j-title">{pick(n.title, lang)}</div>
                <div className="j-desc">{pick(n.desc, lang)}</div>
                <div className="j-meta">
                  <span>{pick(n.dt, lang)}</span>
                  <span className="read">{pick(JOURNAL.read, lang)}</span>
                </div>
              </a>
            ))}
            <div
              className="j-card reveal"
              style={{
                background: "var(--earth)",
                color: "var(--stone)",
                justifyContent: "center",
                alignItems: "center",
                textAlign: "center",
                cursor: "default",
              }}
            >
              <div
                style={{
                  fontFamily: "var(--serif)",
                  fontStyle: "italic",
                  fontSize: 38,
                  lineHeight: 1.2,
                  color: "var(--sand)",
                }}
              >
                {pick(JOURNAL.more.title, lang)}
                <br />
                {pick(JOURNAL.more.title2, lang)}
              </div>
              <div
                style={{
                  fontSize: 9,
                  letterSpacing: ".22em",
                  textTransform: "uppercase",
                  color: "var(--copper)",
                  marginTop: 12,
                }}
              >
                {pick(JOURNAL.more.when, lang)}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
