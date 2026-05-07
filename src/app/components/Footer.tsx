"use client";
import Link from "next/link";
import { CONTENT, pick } from "../lib/content";
import { useLang } from "../lib/lang-context";

const FOOTER_LINKS: ReadonlyArray<ReadonlyArray<string>> = [
  ["/protocols", "/studio", "/#journey", "/medical"],
  ["/membership", "/contact", "/contact", "/contact"],
  ["/studio#location", "/contact", "/journal", "#"],
];

export default function Footer() {
  const { lang } = useLang();
  return (
    <footer>
      <div className="ft-main">
        <div className="ft-brand">
          <div className="f-mark">
            VAL<em>È</em>RE
          </div>
          <p>{pick(CONTENT.footer.body, lang)}</p>
          <div className="ft-addr">
            Bahnhofstrasse 42
            <br />
            8001 Zürich, Switzerland
            <br />
            +41 44 000 00 00
          </div>
        </div>
        {CONTENT.footer.cols.map((col, i) => (
          <div className="ft-col" key={i}>
            <h5>{pick(col.h, lang)}</h5>
            <ul>
              {col.links.map((l, j) => (
                <li key={j}>
                  <Link href={FOOTER_LINKS[i][j] ?? "#"}>{pick(l, lang)}</Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="ft-bottom">
        <span>{pick(CONTENT.footer.legal, lang)}</span>
        <span>{pick(CONTENT.footer.reg, lang)}</span>
        <span>EN · DE</span>
      </div>
    </footer>
  );
}
