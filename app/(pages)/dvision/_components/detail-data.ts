// DVision launch program — per-package detail content.
//
// The /dvision pricing page sells three tiers across two billing periods. This
// file is the single source of truth for the five *detail* pages (one per
// concrete package): what's inside, how the collaboration runs phase by phase,
// the exact price breakdown, and who each package is for. Numbers are derived
// from pricing-data so a price change here never drifts from the cards.
//
// Five packages: Starter is period-independent (a one-time build), while Pro
// and Ultra each exist as a 3-month launch sprint and a 12-month partnership
// (launch + growth). That's 1 + 2 + 2 = 5.
//
// Language: Serbian, Ekavica (mesec, cena — not "mjesec", "cijena").

import {
  type AccentKey,
  type BillingPeriod,
  type Tier,
  type TierId,
  LAUNCH_MONTHS,
  RETAINER_MONTHLY,
  TIERS,
  YEARLY_EFFECTIVE_MONTHLY,
  YEARLY_FREE_MONTHS,
  YEARLY_MONTHS,
  formatEu,
  retainerTotal,
} from "./pricing-data";

export type PackageSlug =
  | "starter"
  | "pro-launch"
  | "pro-godina"
  | "ultra-launch"
  | "ultra-godina";

export interface IncludedGroup {
  title: string;
  items: string[];
}

export interface Phase {
  /** Short label, e.g. "Launch sprint". */
  name: string;
  /** When it runs, e.g. "Mesec 1–3". */
  window: string;
  body: string;
}

export interface PricingLine {
  label: string;
  value: string;
  note?: string;
  /** Emphasised line (the headline number). */
  highlight?: boolean;
}

export interface PackageDetail {
  slug: PackageSlug;
  tierId: TierId;
  period: BillingPeriod | null;
  /** Display name, e.g. "Pro · godina dana". */
  name: string;
  eyebrow: string;
  tagline: string;
  accent: AccentKey;
  badge?: string;
  featured?: boolean;
  /** One-paragraph intro under the hero. */
  summary: string;
  oneTime: number;
  hasRetainer: boolean;
  retainerMonthly?: number;
  /** Months the retainer is billed for (3 or 12); undefined for Starter. */
  billedMonths?: number;
  included: IncludedGroup[];
  phases: Phase[];
  pricingLines: PricingLine[];
  idealFor: string[];
  /** PDF download filename base, e.g. "dvision-pro-godina". */
  pdfBase: string;
}

const tierById = (id: TierId): Tier => {
  const t = TIERS.find((x) => x.id === id);
  if (!t) throw new Error(`Unknown tier: ${id}`);
  return t;
};

const starter = tierById("starter");
const pro = tierById("pro");
const ultra = tierById("ultra");

// Shared copy blocks -------------------------------------------------------

const PRO_INCLUDED: IncludedGroup[] = [
  {
    title: "Sve iz Startera",
    items: [
      "Naming i provera kolizije žiga i domena",
      "Logo i paleta boja",
      "One-pager sajt + waitlist",
      "Predaja završnih fajlova i smernica",
    ],
  },
  {
    title: "Launch foundation",
    items: [
      "In-product terminologija (meni, prozori, installer, EULA)",
      "Changelog, dokumentacija i demo",
      "Naming: 3 predloga, 2 runde revizija",
    ],
  },
  {
    title: "Marketing retainer",
    items: [
      "Reddit, HN, newsletteri, X/Bluesky i GitHub kanali",
      "Beta ops — talasi po 3–5 korisnika",
      "Founder voice ghostwriting (tvoj glas, moj rukopis)",
    ],
  },
];

const ULTRA_EXTRA: IncludedGroup = {
  title: "Ultra dodaci",
  items: [
    "Profesionalni QA (ručni + automatizovani) — uključen",
    "Brand book (kompletne smernice za brend)",
    "YouTube kanal + SEO/comparison stranice",
    "PR, eventi i pricing strategy",
    "Public QA report kao launch sadržaj",
  ],
};

const PRO_QA_NOTE: IncludedGroup = {
  title: "QA (opcionalno)",
  items: ["Profesionalni QA kao zaseban aneks — po dogovoru, nije u ceni paketa."],
};

const LAUNCH_SPRINT_PHASE: Phase = {
  name: "Launch sprint",
  window: `Mesec 1–${LAUNCH_MONTHS}`,
  body:
    "Marketing retainer radi punom parom: kanali (Reddit, HN, newsletteri, X/Bluesky, GitHub), beta talasi po 3–5 korisnika i founder voice ghostwriting. Cilj je čist, rani feedback korisnika i pravi launch moment.",
};

const GROWTH_PHASE: Phase = {
  name: "Growth faza",
  window: `Mesec ${LAUNCH_MONTHS + 1}–${YEARLY_MONTHS}`,
  body:
    "Nakon lansiranja retainer prelazi u growth: zadržava ritam kanala, scale-uje ono što radi i gradi trajnu mašinu za privlačenje korisnika. U godišnjoj saradnji ova faza je uključena — plaćaš je unapred, s popustom.",
};

const setupPhase = (weeks: string, body: string): Phase => ({
  name: "Setup",
  window: weeks,
  body,
});

// The five packages --------------------------------------------------------

export const PACKAGE_DETAILS: PackageDetail[] = [
  {
    slug: "starter",
    tierId: "starter",
    period: null,
    name: "Starter",
    eyebrow: "Plan saradnje",
    tagline: starter.tagline,
    accent: starter.accent,
    summary:
      "Jednokratan branding i launch foundation — ime, logo i sajt sa waitlistom. Bez mesečne obaveze: plaćaš jednom i dobijaš sve što ti treba da izgledaš profesionalno i sakupiš prve prijave.",
    oneTime: starter.oneTime,
    hasRetainer: false,
    included: [
      {
        title: "Naming i zaštita",
        items: ["2 predloga imena", "1 runda revizija", "Provera kolizije žiga i domena"],
      },
      {
        title: "Vizuelni identitet",
        items: ["Logo", "Paleta boja"],
      },
      {
        title: "Sajt i predaja",
        items: ["One-pager sajt + waitlist", "Predaja završnih fajlova i smernica"],
      },
    ],
    phases: [
      setupPhase("Nedelja 1", "Naming: dva predloga, jedna runda revizija i provera kolizije žiga i domena."),
      setupPhase("Nedelja 2", "Logo i paleta boja — vizuelni identitet koji nosi ceo brend."),
      setupPhase("Nedelja 3", "One-pager sajt sa waitlistom — izlaziš u javnost i sakupljaš prve prijave."),
      {
        name: "Predaja",
        window: "Kraj",
        body:
          "Završni fajlovi (logo, paleta, smernice) + sajt. Preuzimaš sve i nastavljaš kako hoćeš — bez ikakve daljnje obaveze.",
      },
    ],
    pricingLines: [
      { label: "Setup fee (jednokratno)", value: `${formatEu(starter.oneTime)} €`, highlight: true },
      { label: "Marketing retainer", value: "—" },
      { label: "Mesečna obaveza", value: "Ne postoji" },
    ],
    idealFor: [
      "Proizvodi koji tek validiraju ideju i žure sa sajtom i imenom",
      "Samci osnivači kojima treba branding bez marketing mašinerije",
      "Svako ko želi waitlist i profesionalan prv utisak, a da ne ulaže u retainer",
    ],
    pdfBase: "dvision-starter",
  },
  {
    slug: "pro-launch",
    tierId: "pro",
    period: "launch",
    name: "Pro · 3 meseca",
    eyebrow: "Launch sprint",
    tagline: pro.tagline,
    accent: pro.accent,
    badge: pro.badge,
    featured: pro.featured,
    summary:
      "Kompletan launch program: branding, sajt i launch foundation, plus tri meseca marketing retainera koji pokreću proizvod — kanali, beta talasi i founder voice. Minimalna obaveza je 3 meseca.",
    oneTime: pro.oneTime,
    hasRetainer: true,
    retainerMonthly: RETAINER_MONTHLY,
    billedMonths: LAUNCH_MONTHS,
    included: [...PRO_INCLUDED, PRO_QA_NOTE],
    phases: [
      setupPhase(
        "Nedelje 1–4",
        "Branding (naming 3 predloga / 2 revizije, logo, paleta), in-product terminologija, launch foundation (changelog, docs, demo) i one-pager sajt sa waitlistom."
      ),
      LAUNCH_SPRINT_PHASE,
    ],
    pricingLines: [
      { label: "Setup fee (jednokratno)", value: `${formatEu(pro.oneTime)} €`, highlight: true },
      {
        label: `Marketing retainer · ${LAUNCH_MONTHS} meseca`,
        value: `${formatEu(retainerTotal("launch"))} €`,
        note: `${formatEu(RETAINER_MONTHLY)} € / mesec · min. ${LAUNCH_MONTHS} meseca`,
      },
      {
        label: "Ukupno (launch)",
        value: `${formatEu(pro.oneTime + retainerTotal("launch"))} €`,
        note: `setup + ${LAUNCH_MONTHS} meseca retainera`,
      },
    ],
    idealFor: [
      "Proizvodi koji idu u javni launch i treba im branding + sajt + marketing odjednom",
      "Timovi koji žele čist launch moment bez godišnje obaveze",
      "Osnivači koji već imaju proizvod, a treba im poruka i kanali",
    ],
    pdfBase: "dvision-pro-launch",
  },
  {
    slug: "pro-godina",
    tierId: "pro",
    period: "yearly",
    name: "Pro · godina dana",
    eyebrow: "Godišnja saradnja",
    tagline:
      "Launch + growth: godišnja saradnja s popustom i growth fazom nakon lansiranja.",
    accent: pro.accent,
    badge: "Najveća ušteda",
    featured: pro.featured,
    summary:
      "Isti kompletan Pro program, samo na godinu dana: launch sprint (1–3) plus growth faza (4–12). Plaćaš godišnje unapred i dobijaš 2 meseca besplatna — efektivna cena ispod mesečne.",
    oneTime: pro.oneTime,
    hasRetainer: true,
    retainerMonthly: YEARLY_EFFECTIVE_MONTHLY,
    billedMonths: YEARLY_MONTHS,
    included: PRO_INCLUDED,
    phases: [
      setupPhase(
        "Nedelje 1–4",
        "Branding, in-product terminologija, launch foundation (changelog, docs, demo) i one-pager sajt sa waitlistom."
      ),
      LAUNCH_SPRINT_PHASE,
      GROWTH_PHASE,
    ],
    pricingLines: [
      { label: "Setup fee (jednokratno)", value: `${formatEu(pro.oneTime)} €` },
      {
        label: `Marketing retainer · ${YEARLY_MONTHS} meseci`,
        value: `${formatEu(retainerTotal("yearly"))} €`,
        note: `${formatEu(YEARLY_EFFECTIVE_MONTHLY)} € / mesec efektivno · plaća se odjednom`,
        highlight: true,
      },
      {
        label: `Popust (${YEARLY_FREE_MONTHS} meseca besplatna)`,
        value: `−${formatEu(RETAINER_MONTHLY * YEARLY_FREE_MONTHS)} €`,
        note: `${YEARLY_FREE_MONTHS} meseca besplatna · −17%`,
      },
    ],
    idealFor: [
      "Timovi koji ozbiljno razmatraju godinu dana i žele najbolju cenu",
      "Proizvodi kojima treba growth mašinerija nakon lansiranja, a ne samo launch",
      "Osnivači koji mogu da plate godišnje unapred i žele 2 meseca besplatna",
    ],
    pdfBase: "dvision-pro-godina",
  },
  {
    slug: "ultra-launch",
    tierId: "ultra",
    period: "launch",
    name: "Ultra · 3 meseca",
    eyebrow: "Kompletan launch",
    tagline: ultra.tagline,
    accent: ultra.accent,
    badge: ultra.badge,
    summary:
      "Sve iz Pro, plus profesionalni QA, brand book, YouTube/SEO i PR — kompletan paket za launch. Retainer pokriva i PR, evente i pricing strategy tokom tri meseca.",
    oneTime: ultra.oneTime,
    hasRetainer: true,
    retainerMonthly: RETAINER_MONTHLY,
    billedMonths: LAUNCH_MONTHS,
    included: [...PRO_INCLUDED, ULTRA_EXTRA],
    phases: [
      setupPhase(
        "Nedelje 1–5",
        "Sve iz Pro set-up-a plus brand book i profesionalni QA (ručni + automatizovani). Proizvod je spreman i testiran."
      ),
      {
        name: "Launch sprint",
        window: `Mesec 1–${LAUNCH_MONTHS}`,
        body:
          "Marketing retainer + PR, eventi i pricing strategy. Public QA report objavljujemo kao launch sadržaj — dokaz kvaliteta koji gradi povjerenje.",
      },
    ],
    pricingLines: [
      { label: "Setup fee (jednokratno)", value: `${formatEu(ultra.oneTime)} €`, highlight: true },
      {
        label: `Marketing retainer · ${LAUNCH_MONTHS} meseca`,
        value: `${formatEu(retainerTotal("launch"))} €`,
        note: `${formatEu(RETAINER_MONTHLY)} € / mesec · min. ${LAUNCH_MONTHS} meseca`,
      },
      {
        label: "Ukupno (launch)",
        value: `${formatEu(ultra.oneTime + retainerTotal("launch"))} €`,
        note: `setup + ${LAUNCH_MONTHS} meseca retainera`,
      },
    ],
    idealFor: [
      "Proizvodi za koje je launch najveći moment i treba im svaki mogući adut",
      "Timovi kojima su QA i brand book od prvog dana bitni",
      "Osnivači koji žele PR, evente i pricing strategy uz launch",
    ],
    pdfBase: "dvision-ultra-launch",
  },
  {
    slug: "ultra-godina",
    tierId: "ultra",
    period: "yearly",
    name: "Ultra · godina dana",
    eyebrow: "Godišnja saradnja",
    tagline:
      "Kompletan paket + growth faza — godišnja saradnja s najvećom vrednošću.",
    accent: ultra.accent,
    badge: ultra.badge,
    summary:
      "Ultimativni paket na godinu dana: sve iz Ultra (QA, brand book, PR) plus growth faza nakon lansiranja. Plaćaš godišnje unapred, dobijaš 2 meseca besplatna i imaš pokrivenost tokom cele godine.",
    oneTime: ultra.oneTime,
    hasRetainer: true,
    retainerMonthly: YEARLY_EFFECTIVE_MONTHLY,
    billedMonths: YEARLY_MONTHS,
    included: [...PRO_INCLUDED, ULTRA_EXTRA],
    phases: [
      setupPhase("Nedelje 1–5", "Sve iz Pro set-up-a plus brand book i profesionalni QA."),
      {
        name: "Launch sprint",
        window: `Mesec 1–${LAUNCH_MONTHS}`,
        body: "Marketing retainer + PR, eventi i pricing strategy. Public QA report kao launch sadržaj.",
      },
      {
        name: "Growth faza",
        window: `Mesec ${LAUNCH_MONTHS + 1}–${YEARLY_MONTHS}`,
        body:
          "Nastavak svih Ultra kanala tokom cele godine: growth mašinerija, PR i pricing strategy se scale-uju dok tim radi na trajnom rastu.",
      },
    ],
    pricingLines: [
      { label: "Setup fee (jednokratno)", value: `${formatEu(ultra.oneTime)} €` },
      {
        label: `Marketing retainer · ${YEARLY_MONTHS} meseci`,
        value: `${formatEu(retainerTotal("yearly"))} €`,
        note: `${formatEu(YEARLY_EFFECTIVE_MONTHLY)} € / mesec efektivno · plaća se odjednom`,
        highlight: true,
      },
      {
        label: `Popust (${YEARLY_FREE_MONTHS} meseca besplatna)`,
        value: `−${formatEu(RETAINER_MONTHLY * YEARLY_FREE_MONTHS)} €`,
        note: `${YEARLY_FREE_MONTHS} meseca besplatna · −17%`,
      },
    ],
    idealFor: [
      "Proizvodi koji launch doživljavaju kao početak, a ne kao kraj",
      "Timovi kojima trebaju QA, brand book i PR uz godišnju growth podršku",
      "Osnivači koji žele najveću vrednost i najbolju cenu po mesecu",
    ],
    pdfBase: "dvision-ultra-godina",
  },
];

export function getPackageDetail(slug: string): PackageDetail | undefined {
  return PACKAGE_DETAILS.find((p) => p.slug === slug);
}

export const PACKAGE_SLUGS = PACKAGE_DETAILS.map((p) => p.slug);

/** Map a tier + billing period to its detail-page slug. Starter is
 *  period-independent; Pro and Ultra split into launch / godina. */
export function detailSlug(tierId: TierId, period: BillingPeriod): PackageSlug {
  if (tierId === "starter") return "starter";
  return `${tierId}-${period === "yearly" ? "godina" : "launch"}` as PackageSlug;
}