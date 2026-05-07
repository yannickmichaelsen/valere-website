"use client";
import { useState, type FormEvent } from "react";
import { CONTACT, pick } from "../lib/content";
import { useLang } from "../lib/lang-context";
import { useReveals } from "../lib/use-reveals";
import PageHero from "../components/PageHero";

export default function ContactPage() {
  const { lang } = useLang();
  useReveals();
  const [sent, setSent] = useState(false);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    // Form is a static prototype: confirm visually, no network call.
    setSent(true);
  };

  const f = CONTACT.form.fields;

  return (
    <div data-route="contact">
      <PageHero
        eyebrow={pick(CONTACT.eyebrow, lang)}
        h1={[
          pick(CONTACT.h1[0], lang),
          pick(CONTACT.h1[1], lang),
          pick(CONTACT.h1[2], lang),
        ]}
        sub={pick(CONTACT.sub, lang)}
      />

      {/* Reservation form */}
      <section>
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(CONTACT.form.eb, lang)}</span>
          </div>
          <div className="form-grid">
            <div className="reveal">
              <h2>
                <span>{pick(CONTACT.form.h2a, lang)}</span>{" "}
                <em>{pick(CONTACT.form.h2b, lang)}</em>
              </h2>
              <p className="intro">{pick(CONTACT.form.intro, lang)}</p>
            </div>
            <form className="reveal" onSubmit={onSubmit}>
              <div className="field">
                <label htmlFor="c-first">{pick(f.first, lang)}</label>
                <input id="c-first" type="text" required />
              </div>
              <div className="field">
                <label htmlFor="c-last">{pick(f.last, lang)}</label>
                <input id="c-last" type="text" required />
              </div>
              <div className="field">
                <label htmlFor="c-email">{pick(f.email, lang)}</label>
                <input id="c-email" type="email" required />
              </div>
              <div className="field">
                <label htmlFor="c-phone">{pick(f.phone, lang)}</label>
                <input id="c-phone" type="tel" />
              </div>
              <div className="field">
                <label htmlFor="c-lang">{pick(f.lang, lang)}</label>
                <select id="c-lang" defaultValue={lang === "de" ? "Deutsch" : "English"}>
                  <option>English</option>
                  <option>Deutsch</option>
                  <option>Français</option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="c-when">{pick(f.when, lang)}</label>
                <input id="c-when" type="text" placeholder={pick(f.whenPh, lang)} />
              </div>
              <div className="field full">
                <label htmlFor="c-purpose">{pick(f.purpose, lang)}</label>
                <input
                  id="c-purpose"
                  type="text"
                  placeholder={pick(f.purposePh, lang)}
                />
              </div>
              <div className="field full">
                <label htmlFor="c-notes">{pick(f.notes, lang)}</label>
                <textarea id="c-notes" placeholder={pick(f.notesPh, lang)} />
              </div>
              <div className="legal full">{pick(f.legal, lang)}</div>
              <div className="full">
                <button type="submit" className="btn-p" disabled={sent}>
                  <span>{sent ? `${pick(f.sent, lang)} ·` : pick(f.send, lang)}</span>
                  <span className="arr" />
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Practice details */}
      <section className="sec-dark">
        <div className="in-w">
          <div className="eb reveal">
            <span>{pick(CONTACT.det.eb, lang)}</span>
          </div>
          <div className="det-grid">
            <div className="reveal">
              <h2>
                <span>{pick(CONTACT.det.h2a, lang)}</span>{" "}
                <em>{pick(CONTACT.det.h2b, lang)}</em>
              </h2>
              <div className="det-list">
                {CONTACT.det.items.map((it, i) => (
                  <div className="it" key={i}>
                    <div className="l">{pick(it.l, lang)}</div>
                    <div className="v">{pick(it.v, lang)}</div>
                  </div>
                ))}
              </div>
            </div>
            <div className="ph reveal">
              <div className="frame" />
              <div className="v">V</div>
              <div className="lbl">Bahnhofstrasse 42 · 8001 Zürich</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
