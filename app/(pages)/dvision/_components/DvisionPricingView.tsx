"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { CheckCircle2, Lock, Sparkles } from "lucide-react";

import AutoTypingConsole from "@/components/ui/auto-typing-console";

import {
  confirmDvisionSelectionAction,
  lockDvisionAction,
  type PersistedSelection,
} from "../actions";
import BillingToggle from "./BillingToggle";
import ComparisonTable from "./ComparisonTable";
import ConfirmPackageModal from "./ConfirmPackageModal";
import PricingCard from "./PricingCard";
import {
  type BillingPeriod,
  type Tier,
  type TierId,
  LAUNCH_DISCOUNT_PERCENT,
  LAUNCH_MONTHS,
  TIERS,
  YEARLY_DISCOUNT_PERCENT,
  YEARLY_MONTHS,
  formatEu,
  meseci,
} from "./pricing-data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const TERMS: { index: string; term: string; body: string }[] = [
  {
    index: "01",
    term: "Paket od 3 meseca (−10%)",
    body: "Brending, izrada sajta i 3 meseca marketing retainera plaćaju se odjednom uz 10% paketnog popusta.",
  },
  {
    index: "02",
    term: "Godišnja saradnja (−20%)",
    body: "Brending, izrada sajta i 12 meseci marketing retainera plaćaju se odjednom uz 20% popusta na ceo iznos.",
  },
  {
    index: "03",
    term: "Cene i valuta",
    body: "Sve cene su izražene u EUR, bez PDV-a.",
  },
  {
    index: "04",
    term: "Potvrda paketa",
    body: "Klikom na „Izaberi paket“ i potvrdom u prozoru vaš izbor se čuva i odmah prosleđuje našem timu.",
  },
];

type DvisionPricingViewProps = {
  initialSelection: PersistedSelection | null;
};

export default function DvisionPricingView({
  initialSelection,
}: DvisionPricingViewProps) {
  const [period, setPeriod] = useState<BillingPeriod>(
    initialSelection?.period ?? "launch"
  );
  const [confirmedSelection, setConfirmedSelection] =
    useState<PersistedSelection | null>(initialSelection);
  const [highlightedTier, setHighlightedTier] = useState<TierId>(
    initialSelection?.tierId ?? "pro"
  );
  const [pendingTier, setPendingTier] = useState<Tier | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [modalError, setModalError] = useState<string | null>(null);
  const [justConfirmedMsg, setJustConfirmedMsg] = useState<string | null>(null);
  const rootRef = useRef<HTMLDivElement>(null);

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

  const handleOpenModal = (tier: Tier) => {
    setModalError(null);
    setPendingTier(tier);
  };

  const handleConfirm = async (note: string) => {
    if (!pendingTier) return;
    setSubmitting(true);
    setModalError(null);

    try {
      const result = await confirmDvisionSelectionAction({
        tierId: pendingTier.id,
        period,
        note,
      });

      if (!result.ok) {
        setModalError(result.error);
        return;
      }

      setConfirmedSelection(result.selection);
      setHighlightedTier(result.selection.tierId);
      setPendingTier(null);
      setJustConfirmedMsg(
        result.emailSent
          ? `Izbor paketa ${result.selection.tierName} (${result.selection.months} ${meseci(result.selection.months)} · ${formatEu(result.selection.finalTotal)} €) je potvrđen i poslat na office@enigmait.rs.`
          : `Izbor paketa ${result.selection.tierName} je sačuvan.${result.warning ? ` (${result.warning})` : ""}`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const confirmedTierAccent =
    TIERS.find((t) => t.id === confirmedSelection?.tierId)?.accent ?? "cyan";

  return (
    <div ref={rootRef} className="no-reveal" data-dv-accent="cyan">
      {/* Hero */}
      <section className="site-gutter theme-section relative pt-28 pb-12 transition-theme sm:pt-32 sm:pb-16">
        <div className="section-heading-glow" aria-hidden />
        <div className="site-container relative z-10">
          {/* Subtle session lock button */}
          <div className="mb-4 flex justify-end">
            <form action={lockDvisionAction}>
              <button
                type="submit"
                className="inline-flex min-h-[36px] cursor-pointer items-center gap-1.5 rounded-full border border-theme theme-card-muted px-3 py-1 text-[11px] font-medium text-theme-muted transition-colors hover:border-[var(--dv-accent-ring)] hover:text-theme-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)]"
              >
                <Lock aria-hidden className="h-3 w-3" />
                <span>Zaključaj ponudu</span>
              </button>
            </form>
          </div>

          <div className="mx-auto max-w-2xl text-center">
            <span
              data-hero
              className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.5em] text-[var(--dv-accent)]"
            >
              DVision · Ponuda saradnje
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
              Brending, web platforma i marketing u tri jasna paketa — uz{" "}
              <span className="font-semibold text-theme-primary">
                {LAUNCH_DISCOUNT_PERCENT}% popusta
              </span>{" "}
              za {LAUNCH_MONTHS} meseca ili{" "}
              <span className="font-semibold text-theme-primary">
                {YEARLY_DISCOUNT_PERCENT}% popusta
              </span>{" "}
              za godišnju saradnju.
            </p>

            <div data-hero className="mt-9 flex flex-col items-center gap-3.5">
              <BillingToggle value={period} onChange={setPeriod} />
              <div className="min-h-[1.75rem]" aria-live="polite">
                {period === "yearly" ? (
                  <p className="inline-flex items-center gap-1.5 rounded-full border border-[var(--dv-accent-ring)] bg-[var(--dv-accent-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--dv-accent)]">
                    <Sparkles aria-hidden className="h-3.5 w-3.5" />
                    <span>
                      Godišnji paket ({YEARLY_MONTHS} meseci) · −{YEARLY_DISCOUNT_PERCENT}% na ceo iznos
                    </span>
                  </p>
                ) : (
                  <p className="text-xs font-medium text-theme-muted">
                    {LAUNCH_MONTHS} meseca saradnje · −{LAUNCH_DISCOUNT_PERCENT}% paketni popust na ceo iznos
                  </p>
                )}
              </div>
            </div>

            {/* Live confirmed status banner (shared across sessions via Convex) */}
            {justConfirmedMsg || confirmedSelection ? (
              <div
                data-dv-accent={confirmedTierAccent}
                role="status"
                aria-live="polite"
                className="mx-auto mt-7 flex max-w-xl items-center justify-center gap-2.5 rounded-[14px] border border-[var(--dv-accent-ring)] bg-[var(--dv-accent-soft)] px-4 py-3 text-left text-xs font-medium text-theme-primary sm:text-sm"
              >
                <CheckCircle2
                  aria-hidden
                  className="h-4 w-4 shrink-0 text-[var(--dv-accent)]"
                />
                <span>
                  {justConfirmedMsg ??
                    `Trenutno potvrđen izbor: ${confirmedSelection!.tierName} · ${confirmedSelection!.months} ${meseci(confirmedSelection!.months)} (${formatEu(confirmedSelection!.finalTotal)} €)`}
                </span>
              </div>
            ) : null}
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
                  selected={
                    confirmedSelection?.tierId === tier.id &&
                    confirmedSelection?.period === period
                  }
                  onChoose={handleOpenModal}
                />
              </div>
            ))}
          </div>
          <p
            data-reveal
            className="mx-auto mt-10 max-w-xl text-center text-xs leading-relaxed text-theme-muted"
          >
            Sve cene su bez PDV-a, u EUR. Popust važi za kompletan paket (brending + sajt + marketing) plaćen odjednom.
          </p>
        </div>
      </section>

      {/* Comparison */}
      <section className="site-gutter theme-section border-t border-theme py-20 transition-theme">
        <div className="site-container space-y-10">
          <header data-reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl leading-snug text-balance text-theme-primary md:text-3xl">
              Poređenje paketa
            </h2>
            <p className="mt-3 text-base leading-relaxed text-theme-muted">
              Jasan pregled svih razlika između Starter, Pro i Ultra paketa.
            </p>
          </header>
          <div data-reveal>
            <ComparisonTable
              period={period}
              highlightedTier={highlightedTier}
              confirmedTierId={confirmedSelection?.tierId ?? null}
              onHighlightTier={setHighlightedTier}
            />
          </div>
        </div>
      </section>

      {/* Terms */}
      <section className="site-gutter theme-section border-t border-theme py-20 transition-theme">
        <div className="site-container grid gap-10 md:grid-cols-[0.42fr_1fr]">
          <header data-reveal>
            <h2 className="text-2xl leading-snug text-balance text-theme-primary md:text-3xl">
              Uslovi saradnje
            </h2>
            <p className="mt-3 text-base leading-relaxed text-theme-muted">
              Kratko i jasno, bez skrivenih stavki.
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

      {/* Confirmation popup modal */}
      <ConfirmPackageModal
        key={pendingTier?.id ?? "closed"}
        tier={pendingTier}
        period={period}
        submitting={submitting}
        error={modalError}
        onClose={() => setPendingTier(null)}
        onConfirm={handleConfirm}
      />
    </div>
  );
}
