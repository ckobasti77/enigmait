"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Check, Download, Link2, Sparkles, X } from "lucide-react";

import AutoTypingConsole from "@/components/ui/auto-typing-console";
import CtaButton from "@/components/ui/cta-button";

import BillingToggle from "./BillingToggle";
import ComparisonTable from "./ComparisonTable";
import PricingCard from "./PricingCard";
import { detailSlug } from "./detail-data";
import {
  type BillingPeriod,
  type TierId,
  TIERS,
  YEARLY_FREE_MONTHS,
  YEARLY_SAVINGS,
  formatEu,
  retainerMonthly,
} from "./pricing-data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// "Izaberi paket" persistence. Chosen plan lives in localStorage and mirrors
// into the ?paket= URL param so any shared link carries the selection.
// useSyncExternalStore keeps SSR/hydration deterministic without effects.
const TIER_IDS: Set<string> = new Set(TIERS.map((t) => t.id));
const TIER_CHOICE = "dvision-tier";
const TIER_CHANGE_EVENT = "dvision-tier-change";

function subscribeToTierStore(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(TIER_CHANGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(TIER_CHANGE_EVENT, onStoreChange);
  };
}

function readSelectedTier(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const fromUrl = new URLSearchParams(window.location.search).get("paket");
    if (fromUrl && TIER_IDS.has(fromUrl)) return fromUrl;
    const fromStore = localStorage.getItem(TIER_CHOICE);
    return fromStore && TIER_IDS.has(fromStore) ? fromStore : null;
  } catch {
    return null;
  }
}

function writeSelectedTier(id: string | null) {
  if (typeof window === "undefined") return;
  try {
    const url = new URL(window.location.href);
    if (id) {
      localStorage.setItem(TIER_CHOICE, id);
      url.searchParams.set("paket", id);
    } else {
      localStorage.removeItem(TIER_CHOICE);
      url.searchParams.delete("paket");
    }
    window.history.replaceState({}, "", url.toString());
    window.dispatchEvent(new Event(TIER_CHANGE_EVENT));
  } catch {
    /* non-fatal */
  }
}

const TERMS: { index: string; term: string; body: string }[] = [
  {
    index: "01",
    term: "Branding i launch",
    body: "Plaća se 40/30/30 po milestone-ima.",
  },
  {
    index: "02",
    term: "Marketing retainer",
    body: "Mesečno unapred, uz minimalnu obavezu od 3 meseca.",
  },
  {
    index: "03",
    term: "Godišnja saradnja",
    body: `${YEARLY_FREE_MONTHS} meseca besplatno — ušteda ${formatEu(YEARLY_SAVINGS)} €.`,
  },
  {
    index: "04",
    term: "Profesionalni QA",
    body: "Van Ultra paketa ide kao zaseban aneks, po dogovoru.",
  },
  {
    index: "05",
    term: "Cene i valuta",
    body: "Sve cene su bez PDV-a; obračun u EUR.",
  },
];

export default function DvisionPricingView() {
  const [period, setPeriod] = useState<BillingPeriod>("launch");
  const [copied, setCopied] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);

  const selectedTier = useSyncExternalStore(
    subscribeToTierStore,
    readSelectedTier,
    () => null
  );

  const activeTierObj = TIERS.find((t) => t.id === selectedTier) ?? null;

  const selectTier = (id: string) => writeSelectedTier(id);
  const clearTier = () => writeSelectedTier(null);

  const handleCopyShareLink = async () => {
    if (typeof window === "undefined" || !activeTierObj) return;
    const url = new URL(window.location.href);
    url.searchParams.set("paket", activeTierObj.id);
    try {
      await navigator.clipboard.writeText(url.toString());
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* clipboard blocked */
    }
  };

  useGSAP(
    () => {
      const reduce =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.from("[data-hero]", {
        opacity: 0,
        y: 22,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.12,
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 26,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    },
    { scope: rootRef }
  );

  const selectedSlug = activeTierObj
    ? detailSlug(activeTierObj.id as TierId, period)
    : null;

  return (
    // `no-reveal` opts the subtree out of the site-wide word-by-word controller
    // so GSAP hero/section entrances and RevealCard border traces never collide.
    <div ref={rootRef} className="no-reveal" data-dv-accent="cyan">
      {/* Hero */}
      <section className="site-gutter theme-section relative pt-28 pb-12 transition-theme sm:pt-32 sm:pb-16">
        <div className="section-heading-glow" aria-hidden />
        <div className="site-container relative z-10">
          <div className="mx-auto max-w-2xl text-center">
            <span
              data-hero
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.5em] text-[var(--dv-accent)]"
            >
              DVision · Launch program
            </span>
            <AutoTypingConsole
              as="h1"
              text="Planovi saradnje"
              className="mt-5 text-center text-4xl text-balance md:text-5xl"
            />
            <p
              data-hero
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-theme-muted md:text-lg"
            >
              Brending, launch sajt i marketing retainer u tri transparentna plana.
              Prebacite na godišnju saradnju za uštedu od{" "}
              <span className="font-semibold tabular-nums text-theme-primary">
                {formatEu(YEARLY_SAVINGS)} €
              </span>
              .
            </p>

            <div data-hero className="mt-9 flex flex-col items-center gap-3.5">
              <BillingToggle value={period} onChange={setPeriod} />
              <div className="min-h-[1.75rem]" aria-live="polite">
                {period === "yearly" ? (
                  <p className="inline-flex items-center gap-1.5 rounded-full border border-[var(--dv-accent-ring)] bg-[var(--dv-accent-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--dv-accent)]">
                    <Sparkles aria-hidden className="h-3.5 w-3.5" />
                    <span>
                      {YEARLY_FREE_MONTHS} meseca besplatno · ušteda{" "}
                      {formatEu(YEARLY_SAVINGS)} € · plaća se odjednom
                    </span>
                  </p>
                ) : (
                  <p className="text-xs font-medium text-theme-muted">
                    Period saradnje i naplate retainera — bez skrivenih stavki
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="site-gutter theme-section pb-20 transition-theme">
        <div className="site-container">
          <div className="grid gap-7 lg:grid-cols-3 lg:items-stretch lg:gap-6">
            {TIERS.map((tier) => (
              <div key={tier.id} className="h-full pt-4">
                <PricingCard
                  tier={tier}
                  period={period}
                  selected={selectedTier === tier.id}
                  onSelect={selectTier}
                />
              </div>
            ))}
          </div>
          <p
            data-reveal
            className="mx-auto mt-10 max-w-xl text-center text-xs leading-relaxed text-theme-muted"
          >
            Cene su bez PDV-a. Branding i launch se plaćaju 40/30/30 po milestone-ima;
            marketing retainer mesečno unapred.
          </p>
        </div>
      </section>

      {/* Comparison */}
      <section className="site-gutter theme-section border-t border-theme py-20 transition-theme">
        <div className="site-container space-y-10">
          <header data-reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl leading-snug text-balance text-theme-primary md:text-3xl">
              Šta je uključeno u svaki plan
            </h2>
            <p className="mt-3 text-base leading-relaxed text-theme-muted">
              Kompletan pregled obima — od naming-a i zaštite žiga do beta talasa i PR-a.
            </p>
          </header>
          <div data-reveal>
            <ComparisonTable
              period={period}
              selectedTier={selectedTier}
              onSelectTier={selectTier}
            />
          </div>
        </div>
      </section>

      {/* Terms */}
      <section className="site-gutter theme-section border-t border-theme py-20 transition-theme">
        <div className="site-container grid gap-10 md:grid-cols-[0.42fr_1fr]">
          <header data-reveal>
            <h2 className="text-2xl leading-snug text-balance text-theme-primary md:text-3xl">
              Uslovi i dinamika plaćanja
            </h2>
            <p className="mt-3 text-base leading-relaxed text-theme-muted">
              Kratko i jasno, bez sitnih slova i skrivenih dodataka.
            </p>
          </header>
          <dl data-reveal className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {TERMS.map((item) => (
              <div
                key={item.term}
                className="group border-t border-theme pt-4 transition-colors hover:border-[var(--dv-accent-ring)]"
              >
                <dt className="flex items-baseline gap-2.5 text-sm font-semibold text-theme-primary">
                  <span
                    aria-hidden
                    className="font-mono text-[11px] font-semibold text-[var(--dv-accent)]"
                  >
                    {item.index}
                  </span>
                  <span>{item.term}</span>
                </dt>
                <dd className="mt-1.5 pl-6 text-sm leading-relaxed text-theme-muted">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="site-gutter theme-section relative border-t border-theme py-24 pb-32 transition-theme">
        <div className="section-heading-glow" aria-hidden />
        <div className="site-container relative z-10">
          <div data-reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl leading-tight text-balance text-theme-primary md:text-4xl">
              Niste sigurni koji plan?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-theme-muted md:text-lg">
              Zakažite kratki poziv. Zajedno procenjujemo obim i prilagođavamo ponudu vašem
              kapacitetu i tempu, bez pritiska.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <CtaButton
                href={selectedSlug ? `/contact?paket=${selectedSlug}` : "/contact"}
                variant="primary"
                size="lg"
              >
                {activeTierObj
                  ? `Zakaži poziv · ${activeTierObj.name}`
                  : "Zakaži poziv"}
              </CtaButton>
            </div>
          </div>
        </div>
      </section>

      {/* Floating peeled-glass selection dock once a tier is picked */}
      {activeTierObj && selectedSlug ? (
        <aside
          data-dv-accent={activeTierObj.accent}
          aria-label="Izabrani paket"
          className="fixed inset-x-0 bottom-[max(1.25rem,env(safe-area-inset-bottom))] z-40 flex justify-center px-4 pointer-events-none"
        >
          <div className="dv-dock pointer-events-auto flex max-w-full flex-wrap items-center justify-center gap-2.5 px-4 py-2 sm:flex-nowrap sm:gap-4 sm:px-5 sm:py-2.5">
            <div className="flex items-center gap-2.5">
              <span
                aria-hidden
                className="h-2.5 w-2.5 shrink-0 rounded-full bg-[var(--dv-accent)] shadow-[0_0_12px_var(--dv-accent-glow)]"
              />
              <div className="leading-tight">
                <div className="flex items-center gap-1.5 text-xs font-bold text-theme-primary sm:text-sm">
                  <span>{activeTierObj.name}</span>
                  {activeTierObj.hasRetainer ? (
                    <span className="text-[11px] font-medium text-[var(--dv-accent)]">
                      · {period === "yearly" ? "godišnje" : "3 meseca"}
                    </span>
                  ) : null}
                </div>
                <div className="text-[11px] tabular-nums text-theme-muted">
                  {formatEu(activeTierObj.oneTime)} €
                  {activeTierObj.hasRetainer
                    ? ` + ${formatEu(retainerMonthly(period))} €/mes`
                    : " jednokratno"}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-1.5 sm:gap-2">
              <a
                href={`/assets/downloads/dvision-${selectedSlug}.pdf`}
                download
                aria-label="Preuzmi PDF za izabrani paket"
                className="inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-theme px-3 text-xs font-semibold text-theme-primary transition-colors hover:border-[var(--dv-accent-ring)] hover:text-[var(--dv-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)]"
              >
                <Download aria-hidden className="h-3.5 w-3.5" />
                <span className="hidden sm:inline">PDF</span>
              </a>

              <button
                type="button"
                onClick={handleCopyShareLink}
                aria-label="Kopiraj link sa izabranim paketom"
                className="inline-flex min-h-[38px] cursor-pointer items-center gap-1.5 rounded-full border border-theme px-3 text-xs font-semibold text-theme-primary transition-colors hover:border-[var(--dv-accent-ring)] hover:text-[var(--dv-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)]"
              >
                {copied ? (
                  <>
                    <Check aria-hidden className="h-3.5 w-3.5 text-[var(--dv-accent)]" />
                    <span className="text-[var(--dv-accent)]">Kopirano</span>
                  </>
                ) : (
                  <>
                    <Link2 aria-hidden className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline">Podeli</span>
                  </>
                )}
              </button>

              <CtaButton
                href={`/contact?paket=${selectedSlug}`}
                variant="primary"
                size="sm"
              >
                Zakaži poziv
              </CtaButton>

              <button
                type="button"
                onClick={clearTier}
                aria-label="Ukloni izbor paketa"
                className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-theme-muted transition-colors hover:bg-muted/60 hover:text-theme-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)]"
              >
                <X aria-hidden className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </aside>
      ) : null}
    </div>
  );
}
