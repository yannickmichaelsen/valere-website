"use client";
import { MEDICAL, pick } from "../lib/content";
import { useLang } from "../lib/lang-context";
import { useReveals } from "../lib/use-reveals";
import PageHero from "../components/PageHero";

export default function MedicalPage() {
  const { lang } = useLang();
  useReveals();

  return (
    <div data-route="medical">
      <PageHero
        eyebrow={pick(MEDICAL.eyebrow, lang)}
        h1={[
          pick(MEDICAL.h1[0], lang),
          pick(MEDICAL.h1[1], lang),
          pick(MEDICAL.h1[2], lang),
        ]}
        sub={pick(MEDICAL.sub, lang)}
      />

      {/* Standard of care */}
      <section>
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(MEDICAL.stand.eb, lang)}</span>
          </div>
          <div className="duo">
            <div className="reveal">
              <h2>
                <span>{pick(MEDICAL.stand.h2a, lang)}</span>{" "}
                <em>{pick(MEDICAL.stand.h2b, lang)}</em>
              </h2>
              <p>{pick(MEDICAL.stand.p1, lang)}</p>
              <p>{pick(MEDICAL.stand.p2, lang)}</p>
            </div>
            <div className="ph reveal" style={{ aspectRatio: "5/6" }}>
              <div className="frame" />
              <div className="v">℞</div>
              <div className="lbl">Examination room · Studio</div>
            </div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="sec-dark">
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(MEDICAL.team.eb, lang)}</span>
          </div>
          <h2 className="ttl reveal">
            <span>{pick(MEDICAL.team.h2a, lang)}</span>{" "}
            <em>{pick(MEDICAL.team.h2b, lang)}</em>
          </h2>
          <div className="team">
            {MEDICAL.team.members.map((m, i) => (
              <div className="tm reveal" key={i}>
                <div className="ph">
                  <div className="frame" />
                  <div className="v">{m.letter}</div>
                </div>
                <div className="role">{pick(m.role, lang)}</div>
                <div className="name">{m.name}</div>
                <div className="b">{pick(m.b, lang)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Evidence */}
      <section>
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(MEDICAL.evid.eb, lang)}</span>
          </div>
          <div className="duo">
            <div className="reveal">
              <h2>
                <span>{pick(MEDICAL.evid.h2a, lang)}</span>{" "}
                <em>{pick(MEDICAL.evid.h2b, lang)}</em>
              </h2>
              <p>{pick(MEDICAL.evid.p1, lang)}</p>
              <p>{pick(MEDICAL.evid.p2, lang)}</p>
            </div>
            <div
              className="ph copper reveal"
              style={{ aspectRatio: "5/6" }}
            >
              <div className="frame" />
              <div className="v" style={{ color: "rgba(44,36,32,.18)" }}>
                ·
              </div>
              <div className="lbl">Evidence over claim</div>
            </div>
          </div>
        </div>
      </section>

      {/* Certification */}
      <section style={{ background: "var(--sand)", color: "var(--earth)" }}>
        <div className="in-w">
          <div className="eb reveal" style={{ color: "var(--earth)" }}>
            <span>{pick(MEDICAL.cert.eb, lang)}</span>
          </div>
          <h2 className="ttl reveal">
            <span>{pick(MEDICAL.cert.h2a, lang)}</span>{" "}
            <em>{pick(MEDICAL.cert.h2b, lang)}</em>
          </h2>
          <div className="tile-grid">
            {MEDICAL.cert.items.map((c, i) => (
              <div
                className="tile reveal"
                style={{ background: "var(--stone)" }}
                key={i}
              >
                <div className="n">{c.n}</div>
                <div className="t">{pick(c.t, lang)}</div>
                <div className="b">{pick(c.b, lang)}</div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
