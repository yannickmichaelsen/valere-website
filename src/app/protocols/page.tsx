"use client";
import Link from "next/link";
import { CONTENT, PROTOCOLS, pick } from "../lib/content";
import { useLang } from "../lib/lang-context";
import { useReveals } from "../lib/use-reveals";
import PageHero from "../components/PageHero";

export default function ProtocolsPage() {
  const { lang } = useLang();
  useReveals();

  return (
    <div data-route="protocols">
      <PageHero
        eyebrow={pick(PROTOCOLS.eyebrow, lang)}
        h1={[
          pick(PROTOCOLS.h1[0], lang),
          pick(PROTOCOLS.h1[1], lang),
          pick(PROTOCOLS.h1[2], lang),
        ]}
        sub={pick(PROTOCOLS.sub, lang)}
      />

      <section>
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(PROTOCOLS.intro.eb, lang)}</span>
          </div>
          <div className="intro-grid">
            <h2 className="reveal">
              <span>{pick(PROTOCOLS.intro.h2a, lang)}</span>{" "}
              <em>{pick(PROTOCOLS.intro.h2b, lang)}</em>
            </h2>
            <div className="reveal">
              <p>{pick(PROTOCOLS.intro.p1, lang)}</p>
              <p>{pick(PROTOCOLS.intro.p2, lang)}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="protocols-list">
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(PROTOCOLS.list.eb, lang)}</span>
          </div>
          <h2 className="ttl reveal">
            <span>{pick(PROTOCOLS.list.h2a, lang)}</span>{" "}
            <em>{pick(PROTOCOLS.list.h2b, lang)}</em>
          </h2>
          <div className="prot">
            {PROTOCOLS.rows.map((p, i) => (
              <Link key={i} className="prot-row reveal" href="/contact">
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
        </div>
      </section>

      <section>
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(PROTOCOLS.note.eb, lang)}</span>
          </div>
          <div className="note-block">
            <div className="key reveal">
              <span>{pick(PROTOCOLS.note.h2a, lang)}</span>
              <br />
              <em>{pick(PROTOCOLS.note.h2b, lang)}</em>
            </div>
            <div className="reveal">
              <p>{pick(PROTOCOLS.note.p, lang)}</p>
              <div style={{ marginTop: 32 }}>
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
