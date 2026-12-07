// DVision Launch Program — single source of truth for pricing, deliverables,
// comparison matrix, server-side order verification, and the 3 single-page PDFs.
//
// Language: Serbian, Ekavica (mesec, cena, vrednost, poverenje).

export const BRANDING_PRICE = 1500;

export const LAUNCH_MONTHS = 3;
export const LAUNCH_DISCOUNT_PERCENT = 10;

export const YEARLY_MONTHS = 12;
export const YEARLY_DISCOUNT_PERCENT = 20;

export type BillingPeriod = "launch" | "yearly";
export type TierId = "starter" | "pro" | "ultra";
export type AccentKey = "sky" | "cyan" | "violet";

export interface CardFeatureItem {
  label: string;
  /** Optional nested bullet list (e.g. Marketing retainer channels or Launch Foundation items). */
  subItems?: string[];
  /** Emphasised carry-over row like "Sve iz Startera". */
  carryOver?: boolean;
}

export interface PdfSection {
  title: string;
  items: string[];
}

export interface Tier {
  id: TierId;
  name: string;
  tagline: string;
  goal: string;
  accent: AccentKey;
  /** One-time branding fee (identical across all tiers). */
  branding: number;
  /** One-time website & web-platform fee. */
  website: number;
  /** Monthly marketing retainer rate (paid upfront for 3 or 12 months). */
  marketingMonthly: number;
  badge?: string;
  featured?: boolean;
  cardFeatures: CardFeatureItem[];
  pdfSections: PdfSection[];
  pdfFile: string;
}

export const TIERS: Tier[] = [
  {
    id: "starter",
    name: "Starter",
    tagline:
      "Kompletan vizuelni identitet, one-page sajt sa SEO i Generative AI optimizacijom i ciljani Reddit marketing.",
    goal: "Postaviti prepoznatljiv brend, obezbediti vidljivost na Google-u i AI pretragama, omogućiti prvim korisnicima direktan pre-launch pristup plug-in-u i pokrenuti rane organske prijave kroz Reddit zajednice.",
    accent: "sky",
    branding: BRANDING_PRICE,
    website: 300,
    marketingMonthly: 400,
    cardFeatures: [
      {
        label: "Brending sistem",
        subItems: [
          "Razrada imena proizvoda, dizajna logoa, palete boja i tipografije",
          "Celokupan vizuelni stil i završni fajlovi spremni za web i plug-in",
        ],
      },
      {
        label: "One-page sajt za pre-launch",
        subItems: [
          "Forma za rani (pre-launch) pristup plug-in-u",
          "Kontakt forma za direktna pitanja korisnika",
        ],
      },
      {
        label: "SEO i Generative AI optimizacija (GEO)",
        subItems: [
          "Tehnički SEO, meta struktura i schema podaci za Google",
          "Strukturiranje sadržaja za preporuke u AI alatima (ChatGPT, Perplexity, Claude)",
        ],
      },
      {
        label: "Marketing retainer",
        subItems: ["Reddit (ciljane SQL Server, DBA i developer zajednice)"],
      },
    ],
    pdfSections: [
      {
        title: "Brending",
        items: [
          "Razrada imena proizvoda, dizajna logoa, palete boja i tipografije",
          "Celokupan vizuelni stil brenda i završni fajlovi spremni za web i proizvod",
        ],
      },
      {
        title: "Web sajt, SEO i Generative AI optimizacija (GEO)",
        items: [
          "Jednostrana prezentacija plug-in-a prilagođena tehničkoj publici",
          "Forma za pre-launch (rani) pristup plug-in-u i kontakt forma na dnu stranice",
          "Tehnički SEO i Generative AI optimizacija (GEO) — vidljivost na Google-u i AI pretragama (ChatGPT, Perplexity, Claude)",
        ],
      },
      {
        title: "Marketing (mesečni retainer)",
        items: [
          "Ciljani Reddit marketing i prisustvo u relevantnim SQL Server, DBA i developerskim zajednicama",
          "Prikupljanje prvih korisnika i ranih povratnih informacija",
        ],
      },
    ],
    pdfFile: "/assets/downloads/dvision-starter.pdf",
  },
  {
    id: "pro",
    name: "Pro",
    tagline:
      "Sve iz Startera + custom Docs admin panel, Changelog, Newsletter/Blog, demo video i 4 developerska kanala.",
    goal: "Izgraditi tehnički jaku web osnovu koju vaš tim samostalno dopunjava (dokumentacija sa kodom, changelog, blog i demo) i otvoriti četiri kanala za stabilan priliv korisnika.",
    accent: "cyan",
    branding: BRANDING_PRICE,
    website: 1000,
    marketingMonthly: 800,
    featured: true,
    badge: "Preporučeno",
    cardFeatures: [
      {
        label: "Sve iz Startera (uključujući SEO i GEO)",
        carryOver: true,
      },
      {
        label: "Launch Foundation (Custom web platforma)",
        subItems: [
          "Custom Docs admin panel — samostalno kreiranje tehničkih stranica, uputstava i blokova koda",
          "Changelog sistem za strukturirano praćenje verzija i izmena plug-in-a",
          "Newsletter / Blog sekcija — posebna stranica za tehničke članke, vodiče i najave",
        ],
      },
      {
        label: "Demo video plug-in-a — jasna video prezentacija ključnih funkcionalnosti",
      },
      {
        label: "Marketing retainer (4 kanala + mesečni plan objava)",
        subItems: [
          "Reddit (SQL Server i DBA zajednice)",
          "Hacker News (tehničko pozicioniranje i launch objave)",
          "X (kontinuirana komunikacija sa developer publikom)",
          "Discord zajednice (direktno uključivanje u relevantne grupe)",
        ],
      },
    ],
    pdfSections: [
      {
        title: "Brending",
        items: [
          "Sve iz Startera — kompletna razrada imena, logoa, palete boja, tipografije i vizuelnog stila",
          "Vizuelni jezik prilagođen tehničkoj dokumentaciji, blogu i video komunikaciji",
        ],
      },
      {
        title: "Web platforma i Launch Foundation",
        items: [
          "Sve iz Startera (pre-launch forma, kontakt, tehnički SEO i Generative AI optimizacija)",
          "Custom Docs admin panel — vaš tim samostalno kreira i uređuje stranice sa blokovima koda i detaljnim objašnjenjima",
          "Changelog sistem za praćenje verzija i posebna Newsletter / Blog stranica na sajtu",
          "Demo video plug-in-a — produkcija i integracija na sajtu",
        ],
      },
      {
        title: "Marketing (mesečni retainer · 4 kanala)",
        items: [
          "Reddit — ciljane SQL Server i DBA zajednice",
          "Hacker News — tehničko pozicioniranje i launch objave",
          "X — redovno prisustvo i komunikacija sa developer publikom",
          "Discord zajednice — direktno uključivanje i građenje poverenja u grupama",
        ],
      },
    ],
    pdfFile: "/assets/downloads/dvision-pro.pdf",
  },
  {
    id: "ultra",
    name: "Ultra",
    tagline:
      "Sve iz Pro + custom community platforma, pokretanje svih video/social mreža i redovna nedeljna produkcija sadržaja.",
    goal: "Izgraditi sopstveni ekosistem oko proizvoda — aktivnu custom community platformu, prisustvo na svim ključnim video i društvenim mrežama i redovnu nedeljnu produkciju za dugoročan rast.",
    accent: "violet",
    branding: BRANDING_PRICE,
    website: 1500,
    marketingMonthly: 1000,
    badge: "Najveća vrednost",
    cardFeatures: [
      {
        label: "Sve iz Pro (uključujući SEO, GEO, Docs admin i 4 kanala)",
        carryOver: true,
      },
      {
        label: "Custom community platforma",
        subItems: [
          "Diskusije, tehnička Q&A sekcija i direktna razmena iskustava korisnika",
          "Predlozi funkcionalnosti, prijave bagova i glasanje zajednice",
          "Povezanost sa dokumentacijom i najavama novih verzija",
        ],
      },
      {
        label: "YouTube i društvene mreže (pokretanje i vođenje)",
        subItems: [
          "YouTube kanal (tehnički tutorijali, prikazi rada i kratki klipovi)",
          "TikTok, Instagram i Facebook (vizuelno i video prisustvo brenda)",
        ],
      },
      {
        label: "Redovna nedeljna produkcija sadržaja",
        subItems: [
          "3 statične objave nedeljno (dizajn + tekst prilagođen svakoj mreži)",
          "1 dinamični video sadržaj nedeljno (scenario, montaža i objavljivanje)",
        ],
      },
      {
        label: "Mesečni pregled rezultata i optimizacija sadržaja po kanalima",
      },
    ],
    pdfSections: [
      {
        title: "Brending",
        items: [
          "Kompletan brend sistem (ime, logo, paleta, tipografija, vizuelni stil) prilagođen web platformi, videu i društvenim mrežama",
        ],
      },
      {
        title: "Web platforma i Custom community platforma",
        items: [
          "Sve iz Pro paketa (pre-launch forma, SEO i GEO, Custom Docs admin panel za blokove koda, Changelog, Blog/Newsletter i Demo video)",
          "Custom community platforma — diskusije, tehnička Q&A sekcija, predlozi funkcionalnosti, prijave bagova i glasanje zajednice",
          "Strukturirana povezanost zajednice sa dokumentacijom i novim verzijama plug-in-a",
        ],
      },
      {
        title: "Marketing, mreže i nedeljna produkcija (mesečni retainer)",
        items: [
          "Svi Pro kanali: Reddit, Hacker News, X i Discord zajednice",
          "Pokretanje i vođenje kanala: YouTube, TikTok, Instagram i Facebook",
          "Nedeljna produkcija: 3 statične objave (dizajn + copy) + 1 dinamični video sadržaj (scenario, montaža, objava)",
          "Mesečni pregled učinka po kanalima i optimizacija tema i formata",
        ],
      },
    ],
    pdfFile: "/assets/downloads/dvision-ultra.pdf",
  },
];

export interface PricingBreakdown {
  months: number;
  discountPercent: number;
  branding: number;
  website: number;
  marketingMonthly: number;
  marketingTotal: number;
  baseTotal: number;
  savings: number;
  finalTotal: number;
}

export function periodMonths(period: BillingPeriod): number {
  return period === "yearly" ? YEARLY_MONTHS : LAUNCH_MONTHS;
}

export function periodDiscount(period: BillingPeriod): number {
  return period === "yearly" ? YEARLY_DISCOUNT_PERCENT : LAUNCH_DISCOUNT_PERCENT;
}

/** Deterministic price computation used by both UI cards and server actions. */
export function computePricing(tier: Tier, period: BillingPeriod): PricingBreakdown {
  const months = periodMonths(period);
  const discountPercent = periodDiscount(period);
  const marketingTotal = tier.marketingMonthly * months;
  const baseTotal = tier.branding + tier.website + marketingTotal;
  const finalTotal = Math.round(baseTotal * (1 - discountPercent / 100));
  const savings = baseTotal - finalTotal;

  return {
    months,
    discountPercent,
    branding: tier.branding,
    website: tier.website,
    marketingMonthly: tier.marketingMonthly,
    marketingTotal,
    baseTotal,
    savings,
    finalTotal,
  };
}

export function getTierById(id: string): Tier | undefined {
  return TIERS.find((t) => t.id === id);
}

/** Serbian number format: 5400 -> "5.400". */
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
  | "Brending"
  | "Web sajt i platforma"
  | "Marketing i sadržaj";

export interface ComparisonRow {
  category: ComparisonCategory;
  label: string;
  /** [starter, pro, ultra]. true = check, false = none, string = custom text. */
  values: [string | boolean, string | boolean, string | boolean];
}

export const COMPARISON: ComparisonRow[] = [
  {
    category: "Brending",
    label: "Ime, logo, paleta boja, tipografija i vizuelni stil",
    values: [true, true, true],
  },
  {
    category: "Web sajt i platforma",
    label: "One-page sajt + forma za pre-launch pristup + kontakt",
    values: [true, true, true],
  },
  {
    category: "Web sajt i platforma",
    label: "SEO i Generative AI optimizacija (GEO)",
    values: [true, true, true],
  },
  {
    category: "Web sajt i platforma",
    label: "Custom Docs admin panel (stranice + blokovi koda)",
    values: [false, true, true],
  },
  {
    category: "Web sajt i platforma",
    label: "Changelog i Newsletter / Blog sekcija",
    values: [false, true, true],
  },
  {
    category: "Web sajt i platforma",
    label: "Demo video plug-in-a",
    values: [false, true, true],
  },
  {
    category: "Web sajt i platforma",
    label: "Custom community platforma (diskusije, Q&A, glasanje)",
    values: [false, false, true],
  },
  {
    category: "Marketing i sadržaj",
    label: "Reddit marketing",
    values: [true, true, true],
  },
  {
    category: "Marketing i sadržaj",
    label: "Hacker News, X i Discord zajednice",
    values: [false, true, true],
  },
  {
    category: "Marketing i sadržaj",
    label: "YouTube, TikTok, Instagram i Facebook",
    values: [false, false, true],
  },
  {
    category: "Marketing i sadržaj",
    label: "Nedeljna produkcija (3 statične + 1 dinamični video)",
    values: [false, false, true],
  },
  {
    category: "Marketing i sadržaj",
    label: "Mesečni pregled rezultata i optimizacija po kanalima",
    values: [false, false, true],
  },
];
