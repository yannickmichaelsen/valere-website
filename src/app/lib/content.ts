/* Static English copy extracted from the design bundle's i18n.js
   (German variants are also included in case we want a switch later). */

type Lang = "en" | "de";
type Pair = { en: string; de: string };

const t = (en: string, de: string): Pair => ({ en, de });

export const CONTENT = {
  nav: {
    protocols: t("Protocols", "Protokolle"),
    studio: t("The Studio", "Das Studio"),
    medical: t("Medical", "Medizin"),
    membership: t("Members", "Mitglieder"),
    journal: t("Journal", "Journal"),
    reserve: t("Reserve", "Reservieren"),
    contact: t("Contact", "Kontakt"),
  },
  hero: {
    eyebrow: t(
      "Precision Health Hospitality · Zürich",
      "Präzisionsmedizin in Gastfreundschaft · Zürich",
    ),
    h1: [
      t("The intelligent", "Die intelligente"),
      t("restoration", "Wiederherstellung"),
      t("of the self.", "des Selbst."),
    ],
    sub: t(
      "Physician-supervised IV nutrition, delivered with Swiss precision in a setting considered down to the minute. Forty-five minutes. Private. Exact.",
      "Ärztlich überwachte IV-Nährstofftherapie, mit Schweizer Präzision in einem bis zur Minute durchdachten Rahmen. Fünfundvierzig Minuten. Privat. Exakt.",
    ),
    ctaReserve: t("Reserve a session", "Sitzung reservieren"),
    ctaProtocols: t("Explore protocols", "Protokolle entdecken"),
    sideTag: t(
      "Nº 01 · The Studio at Bahnhofstrasse",
      "Nº 01 · Das Studio an der Bahnhofstrasse",
    ),
    sideBody: t(
      "A practice at the exact intersection of medical discipline and the art of living well. Founded by physicians for a clientele whose time is their most finite asset.",
      "Eine Praxis am exakten Schnittpunkt von medizinischer Disziplin und Lebenskunst. Von Ärzten gegründet, für eine Klientel, deren Zeit ihr knappstes Gut ist.",
    ),
    sideStats: [
      { label: t("Protocols", "Protokolle"), value: "12" },
      { label: t("Sessions / year", "Sitzungen / Jahr"), value: "4,200" },
      { label: t("Private rooms", "Privatzimmer"), value: "6" },
    ],
    scroll: t("Scroll", "Scrollen"),
  },
  marquee: t(
    "Physician-supervised · Zürich, Switzerland · By appointment · Precision care, measured · Est. MMXXVI · Valère",
    "Ärztlich überwacht · Zürich, Schweiz · Auf Termin · Präzisionspflege, ermessen · Gegr. MMXXVI · Valère",
  ),
  essence: {
    eb: t("01 — Essence", "01 — Essenz"),
    h2: {
      a1: t("A practice,", "Eine Praxis,"),
      a2: t("not a clinic.", "keine Klinik."),
      b1: t("A ritual,", "Ein Ritual,"),
      b2: t("not a treatment.", "keine Behandlung."),
    },
    p1: t(
      "Restoration — the act of returning something of quality to its full condition through expert, considered, precise care. That is the discipline of Valère.",
      "Wiederherstellung — die Rückführung eines Qualitätsobjekts in seinen vollen Zustand durch fachkundige, durchdachte, präzise Pflege. Das ist die Disziplin von Valère.",
    ),
    p2: t(
      "We do not rejuvenate. We do not optimize. We do not detox. We return you to yourself — with the exactitude of medicine and the discretion of a private residence. Sixty minutes, formulated by physicians, delivered in a room designed for the hour you spend here.",
      "Wir verjüngen nicht. Wir optimieren nicht. Wir entgiften nicht. Wir bringen Sie zu sich selbst zurück — mit der Genauigkeit der Medizin und der Diskretion einer Privatresidenz.",
    ),
    p3: t(
      "Everything in the system — the light, the temperature, the material, the music you hear on arrival — has been considered. Nothing is decorative. Nothing is approximate.",
      "Alles im System — das Licht, die Temperatur, das Material, die Musik — wurde bedacht. Nichts ist dekorativ. Nichts ist ungefähr.",
    ),
    meta: [
      { label: t("Founded", "Gegründet"), value: t("Zürich, 2026", "Zürich, 2026") },
      { label: t("Clientele", "Klientel"), value: t("By referral", "Auf Empfehlung") },
      { label: t("Members", "Mitglieder"), value: t("240 capped", "Begrenzt auf 240") },
    ],
  },
  protocols: {
    eb: t("02 — Protocols", "02 — Protokolle"),
    h2a: t("Twelve formulations.", "Zwölf Formulierungen."),
    h2b: t("Each, a discipline.", "Jede, eine Disziplin."),
    sub: t(
      "Physician-developed, clinically-sourced, intravenously delivered. Every protocol begins with a consultation and is calibrated to the session — never prescribed in advance, never repeated without reason.",
      "Ärztlich entwickelt, klinisch bezogen, intravenös verabreicht. Jedes Protokoll beginnt mit einer Konsultation und wird auf die Sitzung kalibriert.",
    ),
    list: [
      {
        n: "01",
        name: t("Clarity", "Klarheit"),
        desc: t(
          "High-dose B-complex with magnesium and amino acids. Formulated for cognitive load and travel fatigue.",
          "Hochdosierter B-Komplex mit Magnesium und Aminosäuren.",
        ),
        time: "45 min",
        price: "CHF 480",
      },
      {
        n: "02",
        name: t("Cellular Recovery", "Zelluläre Erholung"),
        desc: t(
          "High-dose vitamin C with glutathione and selenium. Post-illness, post-intensity, post-transcontinental.",
          "Hochdosiertes Vitamin C mit Glutathion und Selen.",
        ),
        time: "50 min",
        price: "CHF 540",
      },
      {
        n: "03",
        name: t("Restorative Sleep", "Erholsamer Schlaf"),
        desc: t(
          "Magnesium glycinate, L-theanine, and targeted micronutrient profile. Administered late afternoon only.",
          "Magnesiumglycinat, L-Theanin und ein gezieltes Mikronährstoffprofil.",
        ),
        time: "45 min",
        price: "CHF 460",
      },
      {
        n: "04",
        name: t("Athletic Repair", "Athletische Regeneration"),
        desc: t(
          "Branched-chain amino acids, trace minerals, NAD+. Calibrated for load and recovery window.",
          "Verzweigtkettige Aminosäuren, Spurenelemente, NAD+.",
        ),
        time: "55 min",
        price: "CHF 620",
      },
      {
        n: "05",
        name: t("Immune Fortification", "Immunstärkung"),
        desc: t(
          "Vitamin C, D3, zinc, and selenium at therapeutic thresholds. Seasonal, or pre-travel.",
          "Vitamin C, D3, Zink und Selen in therapeutischen Schwellenwerten.",
        ),
        time: "45 min",
        price: "CHF 420",
      },
      {
        n: "06",
        name: t("Executive Reset", "Executive Reset"),
        desc: t(
          "Custom-formulated from physician consultation. The foundational Valère protocol.",
          "Individuell formuliert nach ärztlicher Konsultation.",
        ),
        time: "60 min",
        price: "CHF 720",
      },
    ],
    cta: t("View all twelve protocols", "Alle zwölf Protokolle ansehen"),
  },
  studio: {
    eb: t("03 — The Studio", "03 — Das Studio"),
    h2a: t("A private room,", "Ein privater Raum,"),
    h2b: t("for the hour you spend here.", "für die Stunde, die Sie hier verbringen."),
    label: t(
      "Linen. Lime-washed stone. Bronze fixtures. Music at thirty decibels.",
      "Leinen. Kalkgewaschener Stein. Bronzearmaturen.",
    ),
    cap: t("Studio No 3 · South-facing", "Studio Nº 3 · Südseitig"),
    ha: t("Designed by physicians.", "Von Ärzten konzipiert."),
    hb: t("Finished by an architect.", "Von einem Architekten vollendet."),
    p1: t(
      "Six private rooms. Each finished in unbleached linen, lime-washed stone, and darkened bronze. Each with its own climate, its own music, its own light. The studio does not feel like a clinic — because it is not one.",
      "Sechs Privatzimmer. Jedes ausgestattet mit ungebleichtem Leinen, kalkgewaschenem Stein und dunkler Bronze.",
    ),
    p2: t(
      "The consultation takes place at a desk, not a counter. The session takes place in a reclined chair that could belong in a library. Tea is served before, water during, a warm towel after. Details, precise ones, nobody asked for.",
      "Die Konsultation findet an einem Schreibtisch statt, nicht an einem Tresen. Tee davor, Wasser währenddessen, ein warmes Tuch danach.",
    ),
    feats: [
      {
        n: "i.",
        title: t("Private by design", "Privat von Grund auf"),
        body: t(
          "Separate entrance. No common waiting area. Arrivals are scheduled fifteen minutes apart.",
          "Separater Eingang. Kein gemeinsamer Wartebereich.",
        ),
      },
      {
        n: "ii.",
        title: t("Climate-calibrated", "Klimakalibriert"),
        body: t(
          "Each room with independent temperature, humidity, and circadian-tuned lighting.",
          "Jeder Raum mit unabhängiger Temperatur, Feuchtigkeit und Beleuchtung.",
        ),
      },
      {
        n: "iii.",
        title: t("Materially considered", "Materiell durchdacht"),
        body: t(
          "Linen, wool, travertine, bronze. No plastic in the guest environment.",
          "Leinen, Wolle, Travertin, Bronze. Kein Kunststoff im Gästebereich.",
        ),
      },
    ],
  },
  numbers: {
    eb: t("04 — By the Numbers", "04 — In Zahlen"),
    h2a: t("Medicine is a discipline of", "Medizin ist eine Disziplin der"),
    h2b: t("measurement.", "Messung."),
    stats: [
      {
        n: 100,
        suffix: "%",
        label: t("Physician-supervised", "Ärztlich überwacht"),
        desc: t(
          "Every session reviewed and signed by a Swiss-registered physician.",
          "Jede Sitzung wird von einem Schweizer Arzt geprüft und unterzeichnet.",
        ),
      },
      {
        n: 45,
        sup: "min",
        label: t("Session duration", "Sitzungsdauer"),
        desc: t(
          "Median. Consultations run longer; adherence to time is absolute.",
          "Median. Konsultationen dauern länger; Pünktlichkeit ist absolut.",
        ),
      },
      {
        n: 12,
        label: t("Formulations", "Formulierungen"),
        desc: t(
          "Physician-developed protocols. Each with a measured reason to exist.",
          "Ärztlich entwickelte Protokolle.",
        ),
      },
      {
        n: 240,
        label: t("Founding members", "Gründungsmitglieder"),
        desc: t(
          "Capped for 2026. Access continues by referral thereafter.",
          "Begrenzt auf 2026. Zugang danach nur auf Empfehlung.",
        ),
      },
    ],
  },
  journey: {
    eb: t("05 — The Session", "05 — Die Sitzung"),
    h2a: t("Sixty minutes,", "Sechzig Minuten,"),
    h2b: t("considered down to the minute.", "bis auf die Minute durchdacht."),
    sub: t(
      "Every arrival follows the same sequence — not because the sequence is rigid, but because each step is necessary. Time is not filled; it is earned.",
      "Jede Ankunft folgt der gleichen Sequenz — nicht weil die Sequenz starr wäre, sondern weil jeder Schritt notwendig ist.",
    ),
    rows: [
      {
        n: "i.",
        h: t("Arrival & consultation", "Ankunft & Konsultation"),
        b: t(
          "You are met by name, not by number. A private desk, the day's formulation reviewed, the week's bloodwork considered. Tea, if you take it.",
          "Sie werden mit Namen empfangen, nicht mit einer Nummer.",
        ),
        time: "00:00 — 00:10",
      },
      {
        n: "ii.",
        h: t("Preparation", "Vorbereitung"),
        b: t(
          "You are shown to your studio. Temperature set to your last-recorded preference. Music, or silence. The formulation is drawn by the attending physician, not the technician.",
          "Sie werden in Ihr Studio geführt.",
        ),
        time: "00:10 — 00:15",
      },
      {
        n: "iii.",
        h: t("The session", "Die Sitzung"),
        b: t(
          "Forty minutes. Reading, resting, quiet work. The physician returns at the midpoint. Water is served once; it is not necessary to ask.",
          "Vierzig Minuten. Lesen, Ruhen, leise Arbeit.",
        ),
        time: "00:15 — 00:55",
      },
      {
        n: "iv.",
        h: t("Departure", "Verabschiedung"),
        b: t(
          "Warm towel. A walk back to the entrance via a different route than the one you arrived through. Your next session is proposed, not prescribed.",
          "Warmes Tuch. Ein Rückweg zum Eingang auf einer anderen Route.",
        ),
        time: "00:55 — 01:00",
      },
    ],
  },
  physician: {
    eb: t("06 — The Medicine", "06 — Die Medizin"),
    quote: t(
      "Valère exists at the exact intersection of medical discipline and the art of living well. The medicine is what makes the experience meaningful. The experience is what makes the medicine liveable.",
      "Valère existiert am exakten Schnittpunkt von medizinischer Disziplin und Lebenskunst.",
    ),
    name: "Dr. Alex Becker",
    role: t(
      "Medical Director, Valère · MD, ETH Zürich",
      "Ärztlicher Direktor, Valère · MD, ETH Zürich",
    ),
    cap: t(
      "Dr. Alex Becker · Medical Director · Portrait, Studio No 3",
      "Dr. Alex Becker · Ärztlicher Direktor · Porträt, Studio Nº 3",
    ),
  },
  pillars: {
    eb: t("07 — Philosophy", "07 — Philosophie"),
    h2a: t("Six disciplines.", "Sechs Disziplinen."),
    h2b: t("One standard.", "Ein Standard."),
    sub: t(
      "The principles by which every session is designed, every formulation decided, every surface chosen. They exist to protect one another.",
      "Die Prinzipien, nach denen jede Sitzung gestaltet, jede Formulierung beschlossen wird.",
    ),
    items: [
      {
        n: "i.",
        title: t("Precision in practice", "Präzision in der Praxis"),
        body: t(
          'Exact formulations. Exact times. Exact doses. The word "approximately" does not appear in a Valère record.',
          "Exakte Formulierungen. Exakte Zeiten. Exakte Dosierungen.",
        ),
      },
      {
        n: "ii.",
        title: t("Calm, as standard", "Ruhe, als Standard"),
        body: t(
          "Never reactive, never excitable. The volume of the room is the volume of the care.",
          "Nie reaktiv, nie erregbar.",
        ),
      },
      {
        n: "iii.",
        title: t("Informed restraint", "Informierte Zurückhaltung"),
        body: t(
          "Expertise felt in the structure, not performed in the copy. The physician's knowledge is in what is not said.",
          "Fachwissen, das in der Struktur spürbar ist.",
        ),
      },
      {
        n: "iv.",
        title: t("Discretion as a value", "Diskretion als Wert"),
        body: t(
          "Your sessions are private. Your records are yours. Valère does not participate in the visibility economy.",
          "Ihre Sitzungen sind privat. Ihre Akten gehören Ihnen.",
        ),
      },
      {
        n: "v.",
        title: t("Warmth, without performance", "Wärme, ohne Inszenierung"),
        body: t(
          "Care expressed through the detail nobody asked for. Never through the greeting you heard yesterday.",
          "Pflege, ausgedrückt durch das Detail.",
        ),
      },
      {
        n: "vi.",
        title: t("Quiet confidence", "Stille Selbstsicherheit"),
        body: t(
          "Conviction without arrogance. Valère does not apologize for what it is, and does not seek validation for it.",
          "Überzeugung ohne Arroganz.",
        ),
      },
    ],
  },
  membership: {
    eb: t("08 — Membership", "08 — Mitgliedschaft"),
    h2a: t("Founding", "Gründungs-"),
    h2b: t("members.", "mitglieder."),
    h2c: t("Capped at", "Begrenzt auf"),
    h2d: t("240.", "240."),
    p: t(
      "Membership grants priority reservation, a dedicated physician, and four sessions per quarter at the studio. Access beyond 2026 continues by referral only. A small number of founding places remain.",
      "Die Mitgliedschaft gewährt Vorrang bei Reservierungen, einen festen Arzt und vier Sitzungen pro Quartal.",
    ),
    cta1: t("Request membership", "Mitgliedschaft anfragen"),
    cta2: t("Arrange a private visit", "Privatbesuch vereinbaren"),
    meta: [
      { label: t("Annual", "Jährlich"), value: t("CHF 18,000", "CHF 18’000") },
      { label: t("Sessions included", "Inkl. Sitzungen"), value: t("16 per year", "16 pro Jahr") },
      { label: t("Priority window", "Vorrangfenster"), value: t("14 days ahead", "14 Tage im Voraus") },
      { label: t("Physician", "Arzt"), value: t("Dedicated", "Persönlich") },
    ],
  },
  footer: {
    body: t(
      "The intelligent pause in an exceptional life. Physician-supervised IV nutrition and recovery, delivered with Swiss precision from a private studio on Bahnhofstrasse.",
      "Die intelligente Pause in einem aussergewöhnlichen Leben.",
    ),
    cols: [
      {
        h: t("Practice", "Praxis"),
        links: [
          t("Protocols", "Protokolle"),
          t("The Studio", "Das Studio"),
          t("A Session", "Eine Sitzung"),
          t("Medical Team", "Medizinisches Team"),
        ],
      },
      {
        h: t("Members", "Mitglieder"),
        links: [
          t("Membership", "Mitgliedschaft"),
          t("Referrals", "Empfehlungen"),
          t("Private Visit", "Privatbesuch"),
          t("Gift a Session", "Sitzung verschenken"),
        ],
      },
      {
        h: t("Studio", "Studio"),
        links: [
          t("Hours", "Öffnungszeiten"),
          t("Directions", "Anfahrt"),
          t("Press", "Presse"),
          t("Privacy", "Datenschutz"),
        ],
      },
    ],
    legal: t("© 2026 Valère AG · Zürich", "© 2026 Valère AG · Zürich"),
    reg: t(
      "Swiss medical register · Nº ZH-004821",
      "Schweizerisches Ärzteregister · Nº ZH-004821",
    ),
  },
};

/* ===== Per-page content (Protocols, Studio, Medical, Membership, Journal, Contact) ===== */

export const PROTOCOLS = {
  meta: t("VALÈRE — The Protocols", "VALÈRE — Die Protokolle"),
  eyebrow: t("The Protocols", "Die Protokolle"),
  h1: [
    t("Twelve", "Zwölf"),
    t("formulations.", "Formulierungen."),
    t("Each, exact.", "Jede, exakt."),
  ],
  sub: t(
    "Physician-developed, clinically-sourced, intravenously delivered. Every protocol begins with a consultation and is calibrated to the session.",
    "Ärztlich entwickelt, klinisch bezogen, intravenös verabreicht. Jedes Protokoll beginnt mit einer Konsultation und wird auf die Sitzung kalibriert.",
  ),
  intro: {
    eb: t("On the protocols", "Über die Protokolle"),
    h2a: t("Twelve formulations,", "Zwölf Formulierungen,"),
    h2b: t("never more.", "nie mehr."),
    p1: t(
      "Each protocol exists because there is a measured reason for it to exist. None is added because the market expects it; none is removed because it is rarely chosen. The list is the result of clinical judgement, not consumer trend.",
      "Jedes Protokoll existiert, weil es einen messbaren Grund für seine Existenz gibt.",
    ),
    p2: t(
      "The first session is always Executive Reset — a foundational, physician-formulated baseline against which all subsequent protocols are calibrated.",
      "Die erste Sitzung ist stets Executive Reset — eine fundamentale, ärztlich formulierte Basislinie.",
    ),
  },
  list: {
    eb: t("The Twelve", "Die Zwölf"),
    h2a: t("Formulations", "Formulierungen"),
    h2b: t("by indication.", "nach Indikation."),
  },
  rows: [
    { n: "01", name: t("Clarity & Focus", "Klarheit & Fokus"), desc: t("High-dose B-complex with magnesium and amino acids. Formulated for cognitive load and travel fatigue.", "Hochdosierter B-Komplex mit Magnesium und Aminosäuren."), time: "45 min", price: "CHF 480" },
    { n: "02", name: t("Cellular Recovery", "Zelluläre Erholung"), desc: t("High-dose vitamin C with glutathione and selenium. Post-illness, post-intensity, post-transcontinental.", "Hochdosiertes Vitamin C mit Glutathion und Selen."), time: "50 min", price: "CHF 540" },
    { n: "03", name: t("Restorative Sleep", "Erholsamer Schlaf"), desc: t("Magnesium glycinate, L-theanine, and targeted micronutrient profile. Administered late afternoon only.", "Magnesiumglycinat, L-Theanin und ein gezieltes Mikronährstoffprofil."), time: "45 min", price: "CHF 460" },
    { n: "04", name: t("Athletic Repair", "Athletische Regeneration"), desc: t("Branched-chain amino acids, trace minerals, NAD+. Calibrated for load and recovery window.", "Verzweigtkettige Aminosäuren, Spurenelemente, NAD+."), time: "55 min", price: "CHF 620" },
    { n: "05", name: t("Immune Fortification", "Immunstärkung"), desc: t("Vitamin C, D3, zinc, and selenium at therapeutic thresholds. Seasonal, or pre-travel.", "Vitamin C, D3, Zink und Selen in therapeutischen Schwellenwerten."), time: "45 min", price: "CHF 420" },
    { n: "06", name: t("Executive Reset", "Executive Reset"), desc: t("Custom-formulated from physician consultation. The foundational Valère protocol.", "Individuell formuliert nach ärztlicher Konsultation."), time: "60 min", price: "CHF 720" },
    { n: "07", name: t("Skin Luminance", "Hautlumineszenz"), desc: t("Glutathione, vitamin C, biotin and trace minerals. For visible cellular tone, not cosmetic effect.", "Glutathion, Vitamin C, Biotin und Spurenelemente."), time: "50 min", price: "CHF 560" },
    { n: "08", name: t("Hormonal Calibration", "Hormonelle Kalibrierung"), desc: t("Targeted B-complex, magnesium and adaptogenic micronutrients. By physician indication only.", "Gezielter B-Komplex, Magnesium und adaptogene Mikronährstoffe."), time: "55 min", price: "CHF 640" },
    { n: "09", name: t("Hydration · Foundation", "Hydration · Fundament"), desc: t("Balanced electrolyte solution with B-complex. The cleanest, most considered fluid replacement.", "Ausgewogene Elektrolytlösung mit B-Komplex."), time: "40 min", price: "CHF 360" },
    { n: "10", name: t("Longevity · Cellular", "Langlebigkeit · Zellulär"), desc: t("NAD+ infusion with co-factors. Mitochondrial repair pathways. By assessment.", "NAD+-Infusion mit Co-Faktoren."), time: "90 min", price: "CHF 1,200" },
    { n: "11", name: t("Pre-Performance", "Vor-Leistung"), desc: t("Targeted amino acid and mineral profile, taken 18–36 hours before a demand event.", "Gezieltes Aminosäure- und Mineralprofil."), time: "50 min", price: "CHF 580" },
    { n: "12", name: t("Recovery · Intensive", "Erholung · Intensiv"), desc: t("Extended-duration formulation for post-procedure or post-illness recovery. Physician-led only.", "Verlängerte Formulierung für die Erholung nach Eingriffen oder Krankheit."), time: "75 min", price: "CHF 920" },
  ],
  note: {
    eb: t("Note", "Hinweis"),
    h2a: t("Protocols are calibrated,", "Protokolle werden kalibriert,"),
    h2b: t("never prescribed in advance.", "nie im Voraus verschrieben."),
    p: t(
      "Every Valère session begins with a consultation. The protocol you arrive expecting may be adjusted at the desk before the formulation is drawn. This is not a limitation of the system — it is the system. Medicine that does not adapt to the person in the room is not medicine practiced at this standard.",
      "Jede Valère-Sitzung beginnt mit einer Konsultation.",
    ),
  },
};

export const STUDIO = {
  meta: t("VALÈRE — The Studio", "VALÈRE — Das Studio"),
  eyebrow: t("The Studio", "Das Studio"),
  h1: [
    t("A practice", "Eine Praxis"),
    t("on Bahnhofstrasse,", "an der Bahnhofstrasse,"),
    t("unannounced.", "unauffällig."),
  ],
  sub: t(
    "Six private rooms behind a door without a sign. Designed by physicians, finished by an architect, calibrated for the hour you spend here.",
    "Sechs Privatzimmer hinter einer Tür ohne Schild.",
  ),
  arch: {
    eb: t("01 — Architecture", "01 — Architektur"),
    h2a: t("A building", "Ein Gebäude"),
    h2b: t("on its own terms.", "nach eigenen Regeln."),
    p1: t(
      "The studio occupies the second floor of a 1908 Bahnhofstrasse building, restored in 2025 by Atelier H. Külling. The bones of the original — terrazzo, brass thresholds, deep-set windows — were kept. The rest was made.",
      "Das Studio befindet sich im zweiten Stock eines Bahnhofstrasse-Gebäudes von 1908.",
    ),
    p2: t(
      "Walls are lime-washed plaster, finished by hand. Floors are wide-plank European oak. Ceilings are flat plaster, white but warm. The light is daylight where possible, calibrated where not.",
      "Wände sind handverputzter Kalkputz. Böden bestehen aus breit gedielter europäischer Eiche.",
    ),
  },
  tour: {
    eb: t("02 — A walk through", "02 — Ein Rundgang"),
    h2a: t("Six rooms,", "Sechs Räume,"),
    h2b: t("in sequence.", "in Folge."),
    rooms: [
      { n: "i.", h: t("The Threshold", "Die Schwelle"), b: t("A door without signage on a side street off Bahnhofstrasse. You are buzzed in by name. The lift is panelled in oak. There is no front desk in the conventional sense.", "Eine Tür ohne Schild in einer Seitengasse zur Bahnhofstrasse.") },
      { n: "ii.", h: t("The Salon", "Der Salon"), b: t("A small room — three chairs, a table, a bookshelf with a small but curated selection. You wait here only if you choose to. Most members proceed directly.", "Ein kleiner Raum — drei Sessel, ein Tisch, ein Bücherregal.") },
      { n: "iii.", h: t("The Consultation Desk", "Der Konsultationstisch"), b: t("A walnut desk in a private room, seated on either side. The day's protocol is reviewed here, in conversation, not in checklist form. Tea, if you take it.", "Ein Nussbaumtisch in einem privaten Zimmer.") },
      { n: "iv.", h: t("The Studios — Six", "Die Studios — Sechs"), b: t("Each room is approximately twenty-two square metres. South or east-facing where possible. A reclined chair, a reading light, a single artwork on linen-panelled walls. Independent climate per room.", "Jeder Raum misst etwa zweiundzwanzig Quadratmeter.") },
      { n: "v.", h: t("The Library", "Die Bibliothek"), b: t("A small reading room used between sessions, or at the end of one. No computers. Print magazines selected quarterly. Tea is poured, not requested.", "Ein kleiner Leseraum, zwischen den Sitzungen oder im Anschluss genutzt.") },
      { n: "vi.", h: t("The Departure Corridor", "Der Abgangsweg"), b: t("You leave through a different route than the one you arrived through. This is intentional. The hallway is panelled in oak, the floor in dark stone. You hear no other guests.", "Sie gehen auf einer anderen Route, als jener, auf der Sie kamen.") },
    ],
  },
  mat: {
    eb: t("03 — Materials", "03 — Materialien"),
    h2a: t("What the room", "Woraus der Raum"),
    h2b: t("is made of.", "gemacht ist."),
    items: [
      { n: "i.", t: t("Lime-washed plaster", "Kalkverputz"), b: t("Walls finished by hand in three coats. The colour is exactly that of the brand's Stone — warm, never sterile.", "Wände handverputzt in drei Aufträgen.") },
      { n: "ii.", t: t("European oak", "Europäische Eiche"), b: t("Floors of wide-plank, oil-finished oak. Walked on without noise. Maintained, never lacquered.", "Böden aus breit gedielter, geölter Eiche.") },
      { n: "iii.", t: t("Travertine & bronze", "Travertin & Bronze"), b: t("Threshold stones in honed travertine. Door fittings, taps, and accents in oxidised bronze.", "Schwellsteine aus geschliffenem Travertin.") },
      { n: "iv.", t: t("Unbleached linen", "Ungebleichtes Leinen"), b: t("Wall panels and chair upholstery in heavyweight European linen. Replaced rather than cleaned.", "Wandpaneele und Sesselbezüge aus schwerem europäischem Leinen.") },
      { n: "v.", t: t("No plastic, no screens", "Kein Kunststoff, keine Bildschirme"), b: t("No plastic in the guest environment. No televisions, no advertising surfaces, no checkout terminals.", "Kein Kunststoff im Gästebereich.") },
      { n: "vi.", t: t("Music at thirty decibels", "Musik bei dreissig Dezibel"), b: t("Curated quarterly by a Zürich composer. Or silence — the choice is yours, and respected.", "Vierteljährlich kuratiert von einem Zürcher Komponisten.") },
    ],
  },
  loc: {
    eb: t("04 — Location", "04 — Lage"),
    h2a: t("Bahnhofstrasse 42,", "Bahnhofstrasse 42,"),
    h2b: t("second floor.", "zweiter Stock."),
    p: t(
      "Three minutes from Paradeplatz, four from Hauptbahnhof. The entrance is on the side street; it carries no signage. Members are sent the door code; visitors are met.",
      "Drei Minuten vom Paradeplatz, vier vom Hauptbahnhof. Der Eingang liegt in der Seitengasse.",
    ),
    meta: [
      { l: t("Hours", "Öffnungszeiten"), v: t("Mon–Sat · 08:00 – 19:00", "Mo–Sa · 08:00 – 19:00") },
      { l: t("By appointment", "Auf Termin"), v: t("Always", "Immer") },
      { l: t("Address", "Adresse"), v: t("Bahnhofstrasse 42, 8001 Zürich", "Bahnhofstrasse 42, 8001 Zürich") },
    ],
  },
};

export const MEDICAL = {
  meta: t("VALÈRE — The Medicine", "VALÈRE — Die Medizin"),
  eyebrow: t("The Medicine", "Die Medizin"),
  h1: [
    t("Physician-supervised.", "Ärztlich überwacht."),
    t("Always.", "Immer."),
    t("In the room.", "Im Raum."),
  ],
  sub: t(
    "A physician-led practice, not a treatment chain. Every protocol is signed, every formulation is drawn by the attending physician, every adjustment is on record.",
    "Eine ärztlich geführte Praxis, keine Behandlungskette.",
  ),
  stand: {
    eb: t("01 — Standard of Care", "01 — Pflegestandard"),
    h2a: t("The medicine", "Die Medizin"),
    h2b: t("is in the structure.", "liegt in der Struktur."),
    p1: t(
      "Every Valère session is overseen by a Swiss-registered physician. The physician is the one who reviews the consultation, draws the formulation, monitors the session, and signs the record. There is no nurse-only session at Valère.",
      "Jede Valère-Sitzung wird von einem in der Schweiz registrierten Arzt überwacht.",
    ),
    p2: t(
      "Bloodwork is taken at intake, repeated at member intervals, and integrated into protocol calibration. Without baseline measurement there is no protocol — only a guess.",
      "Blutwerte werden bei Aufnahme genommen.",
    ),
  },
  team: {
    eb: t("02 — The Team", "02 — Das Team"),
    h2a: t("Two physicians.", "Zwei Ärzte."),
    h2b: t("One strategist.", "Ein Stratege."),
    members: [
      { letter: "A", name: "Dr. med. Alex Becker", role: t("Medical Director", "Ärztlicher Direktor"), b: t("MD ETH Zürich, fellowship in nutritional medicine, ten years internal medicine at USZ. Co-founder.", "MD ETH Zürich, Fellowship in Ernährungsmedizin, zehn Jahre Innere Medizin am USZ. Mitgründer.") },
      { letter: "G", name: "Dr. med. Günce Ciklatekerlio", role: t("Medical Director", "Ärztliche Direktorin"), b: t("MD Universität Zürich, board-certified internal medicine. Co-founder, clinical lead for protocol calibration.", "MD Universität Zürich, Fachärztin Innere Medizin. Mitgründerin, klinische Leitung der Protokollkalibrierung.") },
      { letter: "Y", name: "Yannick Michaelsen", role: t("Entrepreneurial Lead", "Unternehmerische Führung"), b: t("MSc in mitochondrial function. Multilingual, FR/DE/EN.", "MSc in mitochondrialer Funktion. Mehrsprachig, FR/DE/EN.") },
    ],
  },
  evid: {
    eb: t("03 — Evidence", "03 — Evidenz"),
    h2a: t("What we", "Was wir"),
    h2b: t("do not say.", "nicht sagen."),
    p1: t(
      'Valère does not promise outcomes it cannot guarantee. We do not use the word "detox." We do not claim to reverse aging. We do not promise that you will feel better in any specific way after any specific session. The honesty is itself a credibility signal.',
      "Valère verspricht keine Ergebnisse, die es nicht garantieren kann.",
    ),
    p2: t(
      "What we do guarantee: pharmaceutical-grade formulations, sourced through Swiss medical supply, drawn by physicians, administered in a calibrated clinical environment, and recorded for your file.",
      "Was wir garantieren: Formulierungen in Pharmaqualität.",
    ),
  },
  cert: {
    eb: t("04 — Certification", "04 — Zertifizierung"),
    h2a: t("Where the practice", "Wo die Praxis"),
    h2b: t("is registered.", "registriert ist."),
    items: [
      { n: "i.", t: t("Swiss Medical Register", "Schweizer Ärzteregister"), b: t("Nº ZH-004821 · Kantonale Ärztegesellschaft Zürich", "Nº ZH-004821 · Kantonale Ärztegesellschaft Zürich") },
      { n: "ii.", t: t("FMH-certified physicians", "FMH-zertifizierte Ärzte"), b: t("All attending physicians hold FMH specialist certification in internal medicine.", "Alle diensthabenden Ärzte verfügen über die FMH-Facharztanerkennung.") },
      { n: "iii.", t: t("Pharmaceutical sourcing", "Pharmazeutische Beschaffung"), b: t("All formulations sourced via Swissmedic-listed pharmaceutical channels. Audit trail per session.", "Alle Formulierungen werden über Swissmedic-gelistete Kanäle bezogen.") },
      { n: "iv.", t: t("Annual clinical review", "Jährliche klinische Prüfung"), b: t("Outcomes, incidents, and protocol calibrations reviewed annually by an external medical board.", "Ergebnisse, Vorfälle und Protokollkalibrierungen werden jährlich geprüft.") },
    ],
  },
};

export const MEMBERSHIP = {
  meta: t("VALÈRE — Membership", "VALÈRE — Mitgliedschaft"),
  eyebrow: t("Membership", "Mitgliedschaft"),
  h1: [
    t("Founding", "Gründungs-"),
    t("members.", "mitglieder."),
    t("Capped at 240.", "Begrenzt auf 240."),
  ],
  sub: t(
    "Membership at Valère is the deepest form of access — a relationship, not a transaction. A small number of founding places remain.",
    "Die Mitgliedschaft bei Valère ist die tiefste Form des Zugangs — eine Beziehung, keine Transaktion.",
  ),
  intro: {
    eb: t("01 — On membership", "01 — Zur Mitgliedschaft"),
    h2a: t("A relationship", "Eine Beziehung"),
    h2b: t("with a practice.", "mit einer Praxis."),
    p1: t(
      "Membership at Valère is structural, not promotional. It exists because a relationship between physician and member produces a measurably different standard of care than a transactional one. Members have a dedicated physician and an integrated medical record.",
      "Die Mitgliedschaft bei Valère ist strukturell, nicht werblich.",
    ),
    p2: t(
      "It is also a commitment of capacity. The studio is small. The membership is capped. Beyond 2026, access continues by referral only.",
      "Sie ist zudem eine Kapazitätsbindung.",
    ),
  },
  tier: {
    eb: t("02 — Tiers", "02 — Stufen"),
    h2a: t("Three structures.", "Drei Strukturen."),
    h2b: t("One discipline.", "Eine Disziplin."),
    cta: t("Apply", "Bewerben"),
    tiers: [
      {
        feat: false,
        l: t("Standard", "Standard"),
        n: t("Membre", "Membre"),
        p: t("CHF 12,000 / year", "CHF 12'000 / Jahr"),
        f: [
          t("Eight sessions per year", "Acht Sitzungen pro Jahr"),
          t("Standard physician rotation", "Standard-Arztrotation"),
          t("Member rate on additional sessions", "Mitgliederpreis auf weitere Sitzungen"),
          t("Annual bloodwork & review", "Jährliche Blutabnahme & Prüfung"),
        ],
      },
      {
        feat: true,
        l: t("Founding · 2026", "Gründung · 2026"),
        n: t("Membre Fondateur", "Membre Fondateur"),
        p: t("CHF 18,000 / year", "CHF 18'000 / Jahr"),
        f: [
          t("Sixteen sessions per year (4 per quarter)", "Sechzehn Sitzungen pro Jahr (4 pro Quartal)"),
          t("Dedicated physician", "Persönlicher Arzt"),
          t("Priority booking — fourteen days ahead", "Vorrang bei der Buchung — vierzehn Tage im Voraus"),
          t("Quarterly bloodwork & integrated record", "Vierteljährliche Blutabnahme & integrierte Akte"),
          t("Two private guest sessions / year", "Zwei private Gastsitzungen / Jahr"),
        ],
      },
      {
        feat: false,
        l: t("Reserve", "Reserve"),
        n: t("Membre Privé", "Membre Privé"),
        p: t("By invitation", "Auf Einladung"),
        f: [
          t("Sessions on request, scheduling absolute", "Sitzungen auf Wunsch, Terminvergabe absolut"),
          t("Out-of-hours access", "Zugang ausserhalb der Öffnungszeiten"),
          t("In-residence sessions, on request", "Sitzungen in Residenz, auf Anfrage"),
          t("Private medical liaison", "Privater medizinischer Liaison"),
          t("By referral only", "Nur auf Empfehlung"),
        ],
      },
    ],
  },
  rules: {
    eb: t("03 — Conditions", "03 — Bedingungen"),
    h2a: t("How membership", "Wie die Mitgliedschaft"),
    h2b: t("works.", "funktioniert."),
    items: [
      { n: "i.", t: t("Capped capacity", "Begrenzte Kapazität"), b: t("240 founding members for 2026. The cap exists so the standard exists. It does not change.", "240 Gründungsmitglieder für 2026.") },
      { n: "ii.", t: t("Annual commitment", "Jahresbindung"), b: t("Memberships run twelve months from activation. Renewal is at member discretion, not automatic.", "Mitgliedschaften laufen zwölf Monate ab Aktivierung.") },
      { n: "iii.", t: t("Referral, after 2026", "Empfehlung, nach 2026"), b: t("Future access is by member referral only. The list is closed when it is closed; no waiting list is published.", "Zukünftiger Zugang erfolgt nur durch Mitgliederempfehlung.") },
      { n: "iv.", t: t("Discretion, mutual", "Diskretion, beiderseits"), b: t("Valère does not name its members. Members do not refer the practice publicly.", "Valère nennt seine Mitglieder nicht.") },
    ],
  },
  cta: {
    eb: t("04 — Apply", "04 — Bewerbung"),
    h2a: t("Request", "Mitgliedschaft"),
    h2b: t("membership.", "anfragen."),
    p: t(
      "A short letter, by hand or by email, to the Medical Director. We respond personally, within seven days.",
      "Ein kurzer Brief, handschriftlich oder per E-Mail, an den Ärztlichen Direktor.",
    ),
  },
};

export const JOURNAL = {
  meta: t("VALÈRE — The Journal", "VALÈRE — Das Journal"),
  eyebrow: t("The Journal", "Das Journal"),
  h1: [
    t("On precision,", "Über Präzision,"),
    t("on restraint,", "über Zurückhaltung,"),
    t("on care.", "über Pflege."),
  ],
  sub: t(
    "Quarterly notes from the practice. Written by the medical team, the architect, and the few outside voices we invite.",
    "Vierteljährliche Notizen aus der Praxis.",
  ),
  read: t("Read note", "Notiz lesen"),
  list: {
    eb: t("Recent", "Aktuell"),
    h2a: t("Field notes,", "Feldnotizen,"),
    h2b: t("slowly written.", "langsam verfasst."),
  },
  feat: {
    cat: t("Practice", "Praxis"),
    title: t('On the word "protocol"', "Über das Wort „Protokoll“"),
    desc: t(
      "What we mean when we use it. What we never use it to mean. A short note on the difference between formulation and prescription.",
      "Was wir meinen, wenn wir es verwenden. Was wir nie damit meinen.",
    ),
    dt: t("03 / 2026 · Dr. Alex Becker", "03 / 2026 · Dr. Alex Becker"),
    cap: t("Studio · Lime-washed wall, morning light", "Studio · Kalkverputzte Wand, Morgenlicht"),
  },
  notes: [
    {
      cat: t("Materials", "Materialien"),
      title: t("On lime-washed walls", "Über kalkverputzte Wände"),
      desc: t("Why the studio is finished by hand, and why three coats are not the same as four. From the architect.", "Warum das Studio handverputzt ist."),
      dt: t("02 / 2026 · H. Külling, Atelier H.", "02 / 2026 · H. Külling, Atelier H."),
    },
    {
      cat: t("Medicine", "Medizin"),
      title: t("NAD+, considered", "NAD+, kritisch betrachtet"),
      desc: t("What the evidence supports, what it does not, and the few cases for which we recommend it. Plainly written.", "Was die Evidenz stützt, was nicht."),
      dt: t("02 / 2026 · Dr. A. Vogel", "02 / 2026 · Dr. A. Vogel"),
    },
    {
      cat: t("Voice", "Stimme"),
      title: t("The vocabulary we refuse", "Das Vokabular, das wir ablehnen"),
      desc: t('Why the words "detox", "glow" and "journey" do not appear in any Valère document. A short list, with reasons.', "Warum bestimmte Begriffe in keinem Valère-Dokument vorkommen."),
      dt: t("01 / 2026 · Brand Office", "01 / 2026 · Markenbüro"),
    },
    {
      cat: t("On the city", "Über die Stadt"),
      title: t("Why Zürich", "Warum Zürich"),
      desc: t("On the relationship between Swiss precision, the city's discretion, and the kind of practice we wanted to build.", "Über das Verhältnis von Schweizer Präzision und der Diskretion dieser Stadt."),
      dt: t("12 / 2025 · Dr. L. Markus", "12 / 2025 · Dr. L. Markus"),
    },
    {
      cat: t("Practice", "Praxis"),
      title: t("On the consultation", "Über die Konsultation"),
      desc: t("Why every session begins at a desk, in conversation. The thirty minutes that are not optional.", "Warum jede Sitzung am Schreibtisch beginnt."),
      dt: t("11 / 2025 · Dr. C. Roth", "11 / 2025 · Dr. C. Roth"),
    },
  ],
  more: {
    title: t("More notes,", "Weitere Notizen,"),
    title2: t("quarterly.", "vierteljährlich."),
    when: t("Q4 / 2026", "Q4 / 2026"),
  },
};

export const CONTACT = {
  meta: t("VALÈRE — Reserve", "VALÈRE — Reservieren"),
  eyebrow: t("Contact & Reserve", "Kontakt & Reservierung"),
  h1: [
    t("By appointment.", "Auf Termin."),
    t("Always.", "Immer."),
    t("Without exception.", "Ohne Ausnahme."),
  ],
  sub: t(
    "There is no walk-in service at Valère. Every session is reserved in advance, every consultation pre-scheduled. The form below is read personally — we respond within one business day.",
    "Bei Valère gibt es keinen Laufkundschaftsbetrieb.",
  ),
  form: {
    eb: t("01 — Reservation", "01 — Reservierung"),
    h2a: t("Request", "Eine erste"),
    h2b: t("a first session.", "Sitzung anfragen."),
    intro: t(
      "For new visitors, the first session is always the Executive Reset — a foundational physician consultation and protocol. Forty-five to sixty minutes. CHF 720.",
      "Für neue Besucher ist die erste Sitzung stets der Executive Reset — eine grundlegende ärztliche Konsultation und Formulierung. Fünfundvierzig bis sechzig Minuten. CHF 720.",
    ),
    fields: {
      first: t("First name", "Vorname"),
      last: t("Last name", "Nachname"),
      email: t("Email", "E-Mail"),
      phone: t("Telephone", "Telefon"),
      lang: t("Preferred language", "Bevorzugte Sprache"),
      purpose: t("Reason for the session", "Anlass der Sitzung"),
      purposePh: t(
        "Briefly — travel recovery, cognitive load, post-illness, etc.",
        "Kurz — Reiseregeneration, kognitive Belastung, nach Krankheit usw.",
      ),
      when: t("Preferred week", "Wunschwoche"),
      whenPh: t("e.g. Week of 12 May", "z. B. Woche vom 12. Mai"),
      notes: t("Anything we should know", "Was wir wissen sollten"),
      notesPh: t(
        "Allergies, prior sessions, recent procedures, referral source.",
        "Allergien, frühere Sitzungen, kürzliche Eingriffe, Empfehlung von.",
      ),
      send: t("Send request", "Anfrage senden"),
      sent: t("Sent", "Gesendet"),
      legal: t(
        "Read personally by Reception. Acknowledged within one business day.",
        "Persönlich von der Rezeption gelesen. Bestätigung binnen eines Werktags.",
      ),
    },
  },
  det: {
    eb: t("02 — Practice details", "02 — Praxisdetails"),
    h2a: t("Where to find us,", "Wo Sie uns finden,"),
    h2b: t("how to reach us.", "wie Sie uns erreichen."),
    items: [
      { l: t("Address", "Adresse"), v: t("Bahnhofstrasse 42, 2nd floor\n8001 Zürich · Switzerland", "Bahnhofstrasse 42, 2. Stock\n8001 Zürich · Schweiz") },
      { l: t("Telephone", "Telefon"), v: t("+41 44 000 00 00", "+41 44 000 00 00") },
      { l: t("Email", "E-Mail"), v: t("reservations@valere.ch", "reservations@valere.ch") },
      { l: t("Medical Director", "Ärztlicher Direktor"), v: t("director@valere.ch", "director@valere.ch") },
      { l: t("Hours", "Öffnungszeiten"), v: t("Monday to Saturday\n08:00 – 19:00", "Montag bis Samstag\n08:00 – 19:00") },
      { l: t("Closed", "Geschlossen"), v: t("Sundays · Public holidays · 23 Dec – 2 Jan", "Sonntage · Feiertage · 23. Dez – 2. Jan") },
    ],
  },
};

export const pick = (p: Pair, lang: Lang): string => p[lang];
export type { Lang, Pair };

