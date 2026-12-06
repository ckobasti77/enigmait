"use client";

import { useRef, useState, useSyncExternalStore } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";

import AutoTypingConsole from "@/components/ui/auto-typing-console";
import CtaButton from "@/components/ui/cta-button";

import BillingToggle from "./BillingToggle";
import ComparisonTable from "./ComparisonTable";
import PricingCard from "./PricingCard";
import {
  type BillingPeriod,
  TIERS,
  formatEu,
  YEARLY_FREE_MONTHS,
  YEARLY_SAVINGS,
} from "./pricing-data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

// "Izaberi paket" persistence. There is no backend DB for this yet, so the
// chosen plan lives in localStorage and is mirrored into the ?paket= URL param
// (a shared link then carries it). useSyncExternalStore reads it hydration-safe
// — the server sees no pick, the client sees the stored one — with no effect and
// no setState-in-effect. Writing dispatches an event so the store re-reads in
// the same tab. A future Convex function on the site's backend could turn this
// into a shared ledger every visitor sees.
const TIER_IDS: Set<string> = new Set(TIERS.map((t) => t.id));
const TIER_CHOICE = "dvision-tier";
const TIER_STORE_EVENT = "dvi…cted";

function subscribeToTierStore(onStoreChange: () => void) {
  if (typeof window === "undefined") return () => {};
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(TIER_STORE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(TIER_STORE_EVENT, onStoreChange);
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

function writeSelectedTier(id: string) {
  if (typeof window === "undefined") return;
  try {
    localStorage.setItem(TIER_CHOICE, id);
    const url = new URL(window.location.href);
    url.searchParams.set("paket", id);
    window.history.replaceState({}, "", url.toString());
    window.dispatchEvent(new Event(TIER_STORE_EVENT));
  } catch {
    /* non-fatal */
  }
}

const TERMS: { term: string; body: string }[] = [
  { term: "Branding i launch", body: "Plaća se 40/30/30 po milestone-ima." },
  { term: "Marketing retainer", body: "Mesečno unapred, uz minimalnu obavezu od 3 meseca." },
  {
    term: "Godišnja saradnja",
    body: `${YEARLY_FREE_MONTHS} meseca besplatno — ušteda ${formatEu(YEARLY_SAVINGS)} €.`,
  },
  { term: "Profesionalni QA", body: "Van Ultra paketa ide kao zaseban aneks, po dogovoru." },
  { term: "Cene", body: "Sve je bez PDV-a; valute u EUR." },
];

export default function DvisionPricingView() {
  const [period, setPeriod] = useState<BillingPeriod>("launch");
  const rootRef = useRef<HTMLDivElement>(null);

  // The chosen plan, read hydration-safe from localStorage / ?paket= URL.
  const selectedTier = useSyncExternalStore(
    subscribeToTierStore,
    readSelectedTier,
    () => null
  );
  const selectTier = (id: string) => writeSelectedTier(id);

  useGSAP(
    () => {
      const reduce =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Reduced motion: render everything in its final state, add no travel.
      if (reduce) return;

      // Hero is above the fold - entrance on mount, not on scroll.
      gsap.from("[data-hero]", {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.15,
      });

      // Pricing cards rise as a row when they enter.
      gsap.utils.toArray<HTMLElement>("[data-card]").forEach((el, index) => {
        gsap.from(el, {
          opacity: 0,
          y: 32,
          duration: 0.7,
          ease: "power3.out",
          delay: index * 0.1,
          scrollTrigger: { trigger: el, start: "top 90%", once: true },
        });
      });

      // Everything else below the fold.
      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 28,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    },
    { scope: rootRef }
  );

  return (
    // The page runs its own GSAP entrance system (hero stagger, card rise,
    // section reveals, price count-up). `no-reveal` opts the whole subtree out
    // of the site-wide word-by-word text controller so the two never fight over
    // the same opacity — same contract ServiceFaq and the project showcases use.
    <div ref={rootRef} className="no-reveal">
      {/* Hero */}
      <section className="site-gutter theme-section relative overflow-x-hidden pt-28 pb-14 transition-theme sm:pt-32 sm:pb-16">
        <div className="section-heading-glow" aria-hidden />
        <div className="site-container relative z-10">
          <div className="mx-auto max-w-2xl text-center">
            <span data-hero className="text-xs uppercase tracking-[0.5em] text-cyan-400">
              Cenovnik
            </span>
            <AutoTypingConsole
              as="h1"
              text="Planovi saradnje"
              className="mt-5 text-center text-4xl md:text-5xl"
            />
            <p
              data-hero
              className="mx-auto mt-5 max-w-xl text-base leading-relaxed text-theme-muted md:text-lg"
            >
              Launch program za DVision: brending, sajt i marketing u tri plana. Cene su
              jasne, bez skrivenih stavki. Prebacite na godišnju saradnju da vidite uštedu.
            </p>
            <div data-hero className="mt-9 flex flex-col items-center gap-3">
              <BillingToggle value={period} onChange={setPeriod} />
              <p className="h-5 text-xs font-medium">
                {period === "yearly" ? (
                  <span className="text-cyan-400">
                    {YEARLY_FREE_MONTHS} meseca besplatna · plaća se odjednom
                  </span>
                ) : (
                  <span className="text-theme-muted">Period saradnje i naplate retaina</span>
                )}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing cards */}
      <section className="site-gutter theme-section pb-20 transition-theme">
        <div className="site-container">
          <div className="grid gap-6 lg:grid-cols-3 lg:items-stretch">
            {TIERS.map((tier) => (
              <div key={tier.id} data-card className="h-full pt-4">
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
            <span className="text-xs uppercase tracking-[0.5em] text-cyan-400">Poređenje</span>
            <h2 className="mt-4 text-2xl leading-snug text-theme-primary md:text-3xl">
              Šta je uključeno u svaki plan
            </h2>
            <p className="mt-3 text-base leading-relaxed text-theme-muted">
              Cenovnik u punom obimu — od naming-a do PR-a.
            </p>
          </header>
          <div data-reveal>
            <ComparisonTable />
          </div>
        </div>
      </section>

      {/* Terms */}
      <section className="site-gutter theme-section border-t border-theme py-20 transition-theme">
        <div className="site-container grid gap-10 md:grid-cols-[0.45fr_1fr]">
          <header data-reveal>
            <span className="text-xs uppercase tracking-[0.5em] text-cyan-400">Uslovi</span>
            <h2 className="mt-4 text-2xl leading-snug text-theme-primary md:text-3xl">
              Kako se plaća
            </h2>
            <p className="mt-3 text-base leading-relaxed text-theme-muted">
              Kratko i jasno, bez sitnih slova.
            </p>
          </header>
          <dl data-reveal className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
            {TERMS.map((item) => (
              <div key={item.term} className="border-t border-theme pt-4">
                <dt className="text-sm font-semibold text-theme-primary">{item.term}</dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-theme-muted">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="site-gutter theme-section relative overflow-x-hidden border-t border-theme py-24 transition-theme">
        <div className="section-heading-glow" aria-hidden />
        <div className="site-container relative z-10">
          <div data-reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl leading-tight text-theme-primary md:text-4xl">
              Niste sigurni koji plan?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-theme-muted md:text-lg">
              Zakažite kratki poziv. Zajedno procenjujemo obim i prilagođavamo ponudu vašem
              kapacitetu i tempu, bez pritiska.
            </p>
            <div className="mt-8 flex justify-center">
              <CtaButton href="/contact" variant="primary" size="lg">
                Zakaži poziv
              </CtaButton>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}