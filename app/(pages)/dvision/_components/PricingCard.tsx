"use client";

import { ArrowRight, Check, Download } from "lucide-react";
import Link from "next/link";

import { RevealCard } from "@/components/ui/card";
import CtaButton from "@/components/ui/cta-button";
import { TraceButton } from "@/components/ui/trace-button";
import { cn } from "@/lib/utils";

import AnimatedPrice from "./AnimatedPrice";
import { detailSlug } from "./detail-data";
import {
  type BillingPeriod,
  type Tier,
  LAUNCH_MONTHS,
  RETAINER_MONTHLY,
  YEARLY_DISCOUNT_PERCENT,
  YEARLY_FREE_MONTHS,
  YEARLY_SAVINGS,
  formatEu,
  retainerMonthly,
  tierTotal,
} from "./pricing-data";

type PricingCardProps = {
  tier: Tier;
  period: BillingPeriod;
  /** This plan is the one the visitor picked ("Izaberi paket"). */
  selected?: boolean;
  /** Called with the tier id when the visitor picks this plan. */
  onSelect?: (id: string) => void;
};

/**
 * Tier card built directly on Enigma IT's `RevealCard` primitive:
 * - Two light streaks split from the top edge and trace the 14px corners in
 *   the tier's own hue (`sky` → `cyan` → `violet`, or phosphor ramp in alt mood).
 * - Featured (`Pro`) and selected cards carry an orbiting 1px conic rim glow
 *   (`.dv-card-conic`) matching the navbar services glass panel.
 * - Setup fee is intentionally static (client requirement: zero animation);
 *   only the monthly retainer counts smoothly 790 ↔ 658 via `AnimatedPrice`.
 */
export default function PricingCard({
  tier,
  period,
  selected = false,
  onSelect,
}: PricingCardProps) {
  const elevated = Boolean(tier.badge);
  const isYearly = period === "yearly";
  const slug = detailSlug(tier.id, period);
  const pdfHref = `/assets/downloads/dvision-${slug}.pdf`;
  const launchSum = tierTotal(tier, "launch");

  return (
    <div
      data-dv-accent={tier.accent}
      data-selected={selected ? "true" : undefined}
      className={cn(
        "dv-card-wrap relative h-full transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        tier.featured && "lg:scale-[1.035]",
        selected && "z-20"
      )}
    >
      {/* Ambient aura behind featured / selected tiers */}
      {elevated || selected ? (
        <div
          aria-hidden
          className={cn(
            "pointer-events-none absolute -inset-3 rounded-[22px] blur-2xl transition-opacity duration-500",
            selected ? "opacity-90" : "opacity-55"
          )}
          style={{
            background:
              "radial-gradient(ellipse 75% 65% at 50% 25%, var(--dv-accent-glow), transparent 75%)",
          }}
        />
      ) : null}

      {/* Orbiting conic 1px rim glow for Pro (featured) or whichever tier is chosen */}
      {tier.featured || selected ? (
        <div aria-hidden className="dv-card-conic" />
      ) : null}

      {/* Top tier badge ("Preporučeno" / "Najveća vrednost") */}
      {tier.badge ? (
        <span className="absolute -top-3.5 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--dv-accent)] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--dv-accent-ink)] shadow-[0_10px_28px_-8px_var(--dv-accent-glow)]">
          {tier.badge}
        </span>
      ) : null}

      {/* Active selection chip */}
      {selected ? (
        <span className="discount-pop absolute -right-2 -top-3.5 z-40 inline-flex items-center gap-1 rounded-full bg-[var(--dv-accent)] px-2.5 py-1 text-[11px] font-bold text-[var(--dv-accent-ink)] shadow-[0_8px_22px_-6px_var(--dv-accent-glow)] ring-2 ring-background">
          <Check aria-hidden className="h-3 w-3 stroke-[2.6]" />
          Izabran
        </span>
      ) : null}

      <RevealCard
        as="article"
        cursorGlow
        className="relative z-10 flex h-full flex-col p-6 sm:p-7"
      >
        {/* Top luminous accent hairline reinforcement */}
        <span
          aria-hidden
          className="pointer-events-none -mx-6 -mt-6 mb-6 block h-1 sm:-mx-7 sm:-mt-7"
          style={{
            background:
              "linear-gradient(90deg, var(--dv-accent), color-mix(in srgb, var(--dv-accent) 32%, transparent) 62%, transparent)",
          }}
        />

        {/* Header */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <h3 className="font-display text-lg font-bold tracking-[0.04em] text-theme-primary">
              {tier.name}
            </h3>
            <span
              aria-hidden
              className="h-2 w-2 rounded-full bg-[var(--dv-accent)] shadow-[0_0_10px_var(--dv-accent-glow)]"
            />
          </div>
          {tier.hasRetainer ? (
            <span className="rounded-full border border-theme px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-theme-muted">
              {isYearly ? "12 mes." : `${LAUNCH_MONTHS} mes.`}
            </span>
          ) : (
            <span className="rounded-full border border-theme px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-theme-muted">
              Jednokratno
            </span>
          )}
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-theme-muted">
          {tier.tagline}
        </p>

        {/* Recessed telemetry price bay:
            Setup fee stays static (never animates); monthly retainer counts
            790 ↔ 658 with tabular-nums and reveals the −17% pill on Yearly. */}
        <div className="dv-price-bay mt-6 p-4">
          <div className="space-y-3">
            {/* Setup fee — static, no animation */}
            <div className="flex items-baseline justify-between gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-theme-muted">
                Setup fee · jednokratno
              </span>
              <span className="flex items-baseline gap-1 whitespace-nowrap tabular-nums">
                <span className="text-2xl font-bold leading-none tracking-tight text-theme-primary sm:text-[1.75rem]">
                  {formatEu(tier.oneTime)}
                </span>
                <span className="text-base font-semibold text-theme-muted">€</span>
              </span>
            </div>

            <div className="h-px bg-border/70" aria-hidden />

            {/* Retainer row */}
            <div className="flex items-center justify-between gap-3">
              <div className="flex flex-wrap items-center gap-1.5">
                <span className="text-[11px] font-semibold uppercase tracking-[0.12em] text-theme-muted">
                  Retainer · mesečno
                </span>
                {tier.hasRetainer && isYearly ? (
                  <span
                    key="yearly-discount-pill"
                    className="discount-pop inline-flex items-center rounded-full bg-[var(--dv-accent)] px-1.5 py-0.5 text-[10px] font-bold leading-none text-[var(--dv-accent-ink)]"
                  >
                    −{YEARLY_DISCOUNT_PERCENT}%
                  </span>
                ) : null}
              </div>

              {tier.hasRetainer ? (
                <div className="flex items-baseline gap-2 whitespace-nowrap tabular-nums">
                  {isYearly ? (
                    <span className="text-xs font-medium text-theme-muted/70 line-through">
                      {formatEu(RETAINER_MONTHLY)} €
                    </span>
                  ) : null}
                  <span className="flex items-baseline gap-1">
                    <AnimatedPrice
                      value={retainerMonthly(period)}
                      reserve={RETAINER_MONTHLY}
                      className="text-2xl font-bold leading-none tracking-tight text-[var(--dv-accent)] sm:text-[1.75rem]"
                    />
                    <span className="text-base font-semibold text-theme-muted">€</span>
                  </span>
                </div>
              ) : (
                <span className="text-2xl font-bold leading-none tracking-tight text-theme-muted/60">
                  —
                </span>
              )}
            </div>
          </div>

          {/* Transparent commitment footer */}
          <p className="mt-3 border-t border-border/50 pt-2.5 text-[11px] leading-snug text-theme-muted">
            {tier.hasRetainer ? (
              isYearly ? (
                <>
                  <span className="font-semibold text-[var(--dv-accent)]">
                    Ušteda {formatEu(YEARLY_SAVINGS)} €
                  </span>{" "}
                  ({YEARLY_FREE_MONTHS} meseca besplatno) · plaća se odjednom · launch + growth
                </>
              ) : (
                <>
                  Min. {LAUNCH_MONTHS} meseca · launch ukupno{" "}
                  <span className="font-semibold tabular-nums text-theme-primary">
                    {formatEu(launchSum)} €
                  </span>
                </>
              )
            ) : (
              <>Bez mesečne obaveze — sve u setup fee-u.</>
            )}
          </p>
        </div>

        {/* Deliverables */}
        <ul className="mt-6 flex-1 space-y-2.5">
          {tier.features.map((feature, index) => {
            const isBaseCarry = index === 0 && feature.startsWith("Sve iz ");
            return (
              <li
                key={feature}
                className={cn(
                  "flex gap-2.5 text-sm leading-relaxed",
                  isBaseCarry
                    ? "font-semibold text-theme-primary"
                    : "text-theme-muted"
                )}
              >
                <Check
                  aria-hidden
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--dv-accent)]"
                />
                <span>{feature}</span>
              </li>
            );
          })}
        </ul>

        {/* Actions */}
        <div className="mt-7 border-t border-theme pt-5">
          {selected ? (
            <CtaButton
              href={`/contact?paket=${slug}`}
              variant="primary"
              size="lg"
              className="w-full"
            >
              Zakaži poziv
            </CtaButton>
          ) : (
            <TraceButton
              variant={elevated ? "primary" : "secondary"}
              size="lg"
              className="w-full"
              onClick={() => onSelect?.(tier.id)}
            >
              Izaberi paket
            </TraceButton>
          )}

          <div className="mt-2.5 flex items-center justify-between gap-2">
            <Link
              href={`/dvision/paket/${slug}`}
              className="group/link inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-2 text-xs font-medium text-theme-muted transition-colors hover:text-[var(--dv-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <span>Detaljno o paketu</span>
              <ArrowRight
                aria-hidden
                className="h-3.5 w-3.5 transition-transform duration-200 group-hover/link:translate-x-0.5"
              />
            </Link>

            <a
              href={pdfHref}
              download
              aria-label={`Preuzmi PDF za ${tier.name}`}
              className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-2.5 text-xs font-medium text-theme-muted transition-colors hover:text-theme-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <Download aria-hidden className="h-3.5 w-3.5" />
              <span>PDF</span>
            </a>
          </div>
        </div>
      </RevealCard>
    </div>
  );
}
