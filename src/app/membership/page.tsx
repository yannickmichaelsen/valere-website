"use client";
import Link from "next/link";
import { CONTENT, MEMBERSHIP, pick } from "../lib/content";
import { useLang } from "../lib/lang-context";
import { useReveals } from "../lib/use-reveals";
import PageHero from "../components/PageHero";

export default function MembershipPage() {
  const { lang } = useLang();
  useReveals();

  return (
    <div data-route="membership">
      <PageHero
        eyebrow={pick(MEMBERSHIP.eyebrow, lang)}
        h1={[
          pick(MEMBERSHIP.h1[0], lang),
          pick(MEMBERSHIP.h1[1], lang),
          pick(MEMBERSHIP.h1[2], lang),
        ]}
        sub={pick(MEMBERSHIP.sub, lang)}
      />

      {/* Intro */}
      <section>
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(MEMBERSHIP.intro.eb, lang)}</span>
          </div>
          <div className="duo">
            <h2 className="reveal">
              <span>{pick(MEMBERSHIP.intro.h2a, lang)}</span>{" "}
              <em>{pick(MEMBERSHIP.intro.h2b, lang)}</em>
            </h2>
            <div className="reveal">
              <p>{pick(MEMBERSHIP.intro.p1, lang)}</p>
              <p>{pick(MEMBERSHIP.intro.p2, lang)}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Tiers */}
      <section style={{ background: "var(--sand)" }}>
        <div className="in-w">
          <div className="eb reveal" style={{ color: "var(--earth)" }}>
            <span>{pick(MEMBERSHIP.tier.eb, lang)}</span>
          </div>
          <h2 className="ttl reveal">
            <span>{pick(MEMBERSHIP.tier.h2a, lang)}</span>{" "}
            <em>{pick(MEMBERSHIP.tier.h2b, lang)}</em>
          </h2>

          <div className="tier-grid">
            {MEMBERSHIP.tier.tiers.map((tier, i) => (
              <div
                className={`tier reveal${tier.feat ? " feat" : ""}`}
                key={i}
              >
                <div className="l">{pick(tier.l, lang)}</div>
                <div className="n">{pick(tier.n, lang)}</div>
                <div className="p">{pick(tier.p, lang)}</div>
                <ul>
                  {tier.f.map((feat, j) => (
                    <li key={j}>{pick(feat, lang)}</li>
                  ))}
                </ul>
                <div className="cta">
                  <Link href="/contact">
                    <span>{pick(MEMBERSHIP.tier.cta, lang)}</span>
                    <span className="arr" />
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Rules */}
      <section>
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(MEMBERSHIP.rules.eb, lang)}</span>
          </div>
          <h2 className="ttl reveal">
            <span>{pick(MEMBERSHIP.rules.h2a, lang)}</span>{" "}
            <em>{pick(MEMBERSHIP.rules.h2b, lang)}</em>
          </h2>
          <div className="tile-grid">
            {MEMBERSHIP.rules.items.map((r, i) => (
              <div className="tile reveal" key={i}>
                <div className="n">{r.n}</div>
                <div className="t">{pick(r.t, lang)}</div>
                <div className="b">{pick(r.b, lang)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="cta-block">
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(MEMBERSHIP.cta.eb, lang)}</span>
          </div>
          <h2 className="reveal">
            <span>{pick(MEMBERSHIP.cta.h2a, lang)}</span>{" "}
            <em>{pick(MEMBERSHIP.cta.h2b, lang)}</em>
          </h2>
          <p className="reveal">{pick(MEMBERSHIP.cta.p, lang)}</p>
          <div className="reveal">
            <Link
              className="btn-p"
              href="/contact"
              style={{ background: "var(--earth)" }}
            >
              <span>{pick(CONTENT.nav.contact, lang)}</span>
              <span className="arr" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
