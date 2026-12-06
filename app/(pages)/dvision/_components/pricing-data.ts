// DVision launch program - pricing model.
//
// Single source of truth for every number on the /dvision page. The billing
// toggle switches the marketing retainer between a 3-month launch sprint and a
// 12-month partnership; the one-time branding fee never changes. Adjust the
// constants here and the whole page (cards, table, totals, savings) follows.

export const RETAINER_MONTHLY = 790;

// Launch sprint: the retainer's minimum commitment.
export const LAUNCH_MONTHS = 3;
export const LAUNCH_RETAINER = RETAINER_MONTHLY * LAUNCH_MONTHS; // 2.370

// Yearly partnership: 12 months, 2 of them free.
export const YEARLY_MONTHS = 12;
export const YEARLY_FREE_MONTHS = 2;
export const YEARLY_RETAINER = RETAINER_MONTHLY * (YEARLY_MONTHS - YEARLY_FREE_MONTHS); // 7.900
export const YEARLY_EFFECTIVE_MONTHLY = Math.round(YEARLY_RETAINER / YEARLY_MONTHS); // 658
export const YEARLY_SAVINGS = RETAINER_MONTHLY * YEARLY_MONTHS - YEARLY_RETAINER; // 1.580

/** Yearly discount vs. paying month-to-month, rounded — the classic "17% off". */
export const YEARLY_DISCOUNT_PERCENT = Math.round(
  (1 - YEARLY_EFFECTIVE_MONTHLY / RETAINER_MONTHLY) * 100
); // 17

export type BillingPeriod = "launch" | "yearly";

export type TierId = "starter" | "pro" | "ultra";

/** Per-tier accent color — a cool→premium ramp (sky → cyan → violet) that gives
   each plan its own identity and nudges the eye up toward the larger plans. */
export type AccentKey = "sky" | "cyan" | "violet";

export interface Tier {
  id: TierId;
  name: string;
  tagline: string;
  accent: AccentKey;
  /** One-time branding + launch foundation fee. Never changes with the toggle. */
  oneTime: number;
  /** Whether this tier carries the marketing retainer. */
  hasRetainer: boolean;
  badge?: string;
  featured?: boolean;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export const TIERS: Tier[] = [
  {
    id: "starter",
    name: "Starter",
    tagline: "Ime, logo i sajt sa waitlistom — sve za početak, bez mesečne obaveze.",
    accent: "sky",
    oneTime: 2400,
    hasRetainer: false,
    features: [
      "Naming: 2 predloga, 1 runda revizija",
      "Provera kolizije žiga i domena",
      "Logo i paleta boja",
      "One-pager sajt + waitlist",
      "Predaja završnih fajlova i smernica",
    ],
    ctaLabel: "Zakaži poziv",
    ctaHref: "/contact",
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Launch program: brending, sajt i marketing retainer — sve što pokreće proizvod.",
    accent: "cyan",
    oneTime: 3100,
    hasRetainer: true,
    featured: true,
    badge: "Preporučeno",
    features: [
      "Sve iz Startera",
      "Naming: 3 predloga, 2 runde revizija",
      "In-product terminologija (meni, prozori, installer, EULA)",
      "Launch foundation: changelog, docs i demo",
      "Marketing retainer: Reddit, HN, newsletteri, X/Bluesky, GitHub",
      "Beta ops (talasi po 3–5) + founder voice ghostwriting",
    ],
    ctaLabel: "Zakaži poziv",
    ctaHref: "/contact",
  },
  {
    id: "ultra",
    name: "Ultra",
    tagline: "Sve iz Pro + QA, brand book i PR — kompletan paket za launch i nakon njega.",
    accent: "violet",
    badge: "Najveća vrednost",
    oneTime: 3900,
    hasRetainer: true,
    features: [
      "Sve iz Pro",
      "Profesionalni QA (ručni + automatizovani)",
      "Brand book",
      "YouTube kanal + SEO/comparison stranice",
      "Retainer pokriva PR, evente i pricing strategy",
      "Public QA report kao launch sadržaj",
    ],
    ctaLabel: "Zakaži poziv",
    ctaHref: "/contact",
  },
];

/** Retainer total for the selected billing period. */
export function retainerTotal(period: BillingPeriod): number {
  return period === "launch" ? LAUNCH_RETAINER : YEARLY_RETAINER;
}

/** Effective monthly retainer rate shown for the selected period. */
export function retainerMonthly(period: BillingPeriod): number {
  return period === "launch" ? RETAINER_MONTHLY : YEARLY_EFFECTIVE_MONTHLY;
}

/** Full commitment total for a tier under the selected period. */
export function tierTotal(tier: Tier, period: BillingPeriod): number {
  return tier.oneTime + (tier.hasRetainer ? retainerTotal(period) : 0);
}

/** Serbian number format: 5470 -> "5.470". */
export function formatEu(value: number): string {
  return String(Math.round(value)).replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

/** Serbian plural for "mesec": 1 -> mesec, 3 -> meseca, 12 -> meseci. */
export function meseci(n: number): string {
  const m10 = n % 10;
  const m100 = n % 100;
  if (m10 === 1 && m100 !== 11) return "mesec";
  if (m10 >= 2 && m10 <= 4 && (m100 < 12 || m100 > 14)) return "meseca";
  return "meseci";
}

export type ComparisonCategory =
  | "Brending i identitet"
  | "Launch foundation"
  | "Marketing, QA i rast";

export interface ComparisonRow {
  category: ComparisonCategory;
  label: string;
  /** [starter, pro, ultra]. true = check, false = none, string = custom text. */
  values: [string | boolean, string | boolean, string | boolean];
}

export const COMPARISON: ComparisonRow[] = [
  {
    category: "Brending i identitet",
    label: "Naming: predlozi / runde revizija",
    values: ["2 / 1", "3 / 2", "3 / 2"],
  },
  {
    category: "Brending i identitet",
    label: "Provera kolizije žiga i domena",
    values: [true, true, true],
  },
  {
    category: "Brending i identitet",
    label: "Logo i paleta boja",
    values: [true, true, true],
  },
  {
    category: "Brending i identitet",
    label: "Brand book",
    values: [false, false, true],
  },
  {
    category: "Brending i identitet",
    label: "In-product terminologija (meni, installer, EULA)",
    values: [false, true, true],
  },
  {
    category: "Launch foundation",
    label: "One-pager sajt + waitlist",
    values: [true, true, true],
  },
  {
    category: "Launch foundation",
    label: "Changelog i dokumentacija",
    values: [false, true, true],
  },
  {
    category: "Launch foundation",
    label: "Demo video plug-in-a",
    values: [false, true, true],
  },
  {
    category: "Marketing, QA i rast",
    label: "Marketing retainer (kanali)",
    values: [false, true, true],
  },
  {
    category: "Marketing, QA i rast",
    label: "Beta ops + founder voice",
    values: [false, true, true],
  },
  {
    category: "Marketing, QA i rast",
    label: "Profesionalni QA",
    values: [false, "aneks", "uključen"],
  },
  {
    category: "Marketing, QA i rast",
    label: "YouTube kanal + SEO stranice",
    values: [false, false, true],
  },
  {
    category: "Marketing, QA i rast",
    label: "PR / eventi / pricing strategy",
    values: [false, false, true],
  },
];
