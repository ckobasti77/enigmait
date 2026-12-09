"use client";

import { Check, FileText } from "lucide-react";

import { Card } from "@/components/ui/card";
import { TraceButton } from "@/components/ui/trace-button";
import { cn } from "@/lib/utils";

import AnimatedPrice from "./AnimatedPrice";
import {
  type BillingPeriod,
  type Tier,
  computePricing,
  formatEu,
  meseci,
} from "./pricing-data";

type PricingCardProps = {
  tier: Tier;
  period: BillingPeriod;
  /** Whether this tier is currently confirmed/chosen. */
  selected?: boolean;
  /** Opens the confirmation modal for this tier. */
  onChoose: (tier: Tier) => void;
};

/**
 * Tier card built on Enigma IT's `RevealCard` primitive:
 * - Price bay splits clearly into Brending + Sajt + Marketing (mesečno),
 *   underlined by the full base price (struck-through on the left) and the
 *   discounted total on the right (−10% for 3 months, −20% for 12 months).
 * - PDF offer link sits above the bottom CTA; "Izaberi paket" is anchored at
 *   the very bottom of every card.
 */
export default function PricingCard({
  tier,
  period,
  selected = false,
  onChoose,
}: PricingCardProps) {
  const elevated = Boolean(tier.badge);
  const calc = computePricing(tier, period);
  const yearlyCalc = computePricing(tier, "yearly");

  return (
    <div
      data-dv-accent={tier.accent}
      data-selected={selected ? "true" : undefined}
      className={cn(
        "dv-card-wrap relative h-full transition-[translate] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]",
        tier.featured && "lg:-translate-y-2",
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

      {/* Orbiting conic 1px rim glow for Pro (featured) or confirmed tier */}
      {tier.featured || selected ? (
        <div aria-hidden className="dv-card-conic" />
      ) : null}

      {/* Top tier badge */}
      {tier.badge ? (
        <span className="absolute -top-3.5 left-1/2 z-30 -translate-x-1/2 whitespace-nowrap rounded-full bg-[var(--dv-accent)] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[var(--dv-accent-ink)] shadow-[0_10px_28px_-8px_var(--dv-accent-glow)]">
          {tier.badge}
        </span>
      ) : null}

      {/* Confirmed selection chip */}
      {selected ? (
        <span className="discount-pop absolute -right-2 -top-3.5 z-40 inline-flex items-center gap-1 rounded-full bg-[var(--dv-accent)] px-2.5 py-1 text-[11px] font-bold text-[var(--dv-accent-ink)] shadow-[0_8px_22px_-6px_var(--dv-accent-glow)] ring-2 ring-background">
          <Check aria-hidden className="h-3 w-3 stroke-[2.6]" />
          Izabran
        </span>
      ) : null}

      <Card
        as="article"
        cursorGlow
        className="relative z-10 flex h-full flex-col p-6 sm:p-7"
      >
        {/* Top luminous hairline bar */}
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
          <span className="rounded-full border border-theme px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-[0.14em] text-theme-muted">
            {calc.months} {meseci(calc.months)}
          </span>
        </div>

        <p className="mt-2.5 text-sm leading-relaxed text-theme-muted">
          {tier.tagline}
        </p>

        {/* Recessed telemetry price bay:
            Brending + Sajt + Marketing (mesečno), underlined by struck-through
            full total on the left and discounted final price on the right. */}
        <div className="dv-price-bay mt-6 p-4">
          <div className="space-y-2.5 text-xs">
            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold uppercase tracking-[0.12em] text-theme-muted">
                Brending
              </span>
              <span className="text-sm font-bold tabular-nums text-theme-primary">
                {formatEu(calc.branding)} €
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold uppercase tracking-[0.12em] text-theme-muted">
                Sajt
              </span>
              <span className="text-sm font-bold tabular-nums text-theme-primary">
                {formatEu(calc.website)} €
              </span>
            </div>

            <div className="flex items-baseline justify-between gap-3">
              <span className="font-semibold uppercase tracking-[0.12em] text-theme-muted">
                Marketing · mesečno
              </span>
              <span className="text-right tabular-nums">
                <span className="text-sm font-bold text-theme-primary">
                  {formatEu(calc.marketingMonthly)} €
                </span>
                <span className="ml-1 text-[11px] font-medium text-theme-muted">
                  / mes × {calc.months}
                </span>
              </span>
            </div>
          </div>

          {/* Underlined total row: struck-through full price left, final price right */}
          <div className="mt-3.5 border-t border-border/80 pt-3">
            <div className="flex items-center justify-between gap-2 text-[10px] font-semibold uppercase tracking-[0.14em] text-theme-muted">
              <span>Ukupno ({calc.months} {meseci(calc.months)})</span>
              <span
                key={`disc-${calc.discountPercent}`}
                className="discount-pop rounded-full bg-[var(--dv-accent)] px-2 py-0.5 text-[10px] font-bold leading-none text-[var(--dv-accent-ink)]"
              >
                −{calc.discountPercent}%
              </span>
            </div>

            <div className="mt-2 flex items-baseline justify-between gap-3 tabular-nums">
              <span className="text-base font-semibold text-theme-muted/70 line-through">
                {formatEu(calc.baseTotal)} €
              </span>
              <span className="flex items-baseline gap-1 whitespace-nowrap">
                <AnimatedPrice
                  value={calc.finalTotal}
                  reserve={yearlyCalc.finalTotal}
                  className="text-3xl font-bold leading-none tracking-tight text-[var(--dv-accent)]"
                />
                <span className="text-lg font-semibold text-theme-muted">€</span>
              </span>
            </div>

            <p className="mt-2 text-[11px] leading-snug text-theme-muted">
              Ušteda{" "}
              <span className="font-semibold tabular-nums text-[var(--dv-accent)]">
                {formatEu(calc.savings)} €
              </span>{" "}
              · plaćanje u 3 rate:{" "}
              <span className="font-medium tabular-nums text-theme-primary">
                40% – 30% – 30%
              </span>
            </p>
          </div>
        </div>

        {/* Deliverables with support for structured sub-lists */}
        <ul className="mt-6 flex-1 space-y-3">
          {tier.cardFeatures.map((item) => (
            <li key={item.label} className="text-sm leading-relaxed">
              <div
                className={cn(
                  "flex gap-2.5",
                  item.carryOver
                    ? "font-semibold text-theme-primary"
                    : "text-theme-primary/90"
                )}
              >
                <Check
                  aria-hidden
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--dv-accent)]"
                />
                <span>{item.label}</span>
              </div>
              {item.subItems && item.subItems.length > 0 ? (
                <ul className="mt-1.5 ml-6 space-y-1 text-xs leading-relaxed text-theme-muted">
                  {item.subItems.map((sub) => (
                    <li key={sub} className="flex gap-2">
                      <span
                        aria-hidden
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--dv-accent)]/75"
                      />
                      <span>{sub}</span>
                    </li>
                  ))}
                </ul>
              ) : null}
            </li>
          ))}
        </ul>

        {/* PDF offer link above bottom CTA; "Izaberi paket" pinned at the very bottom */}
        <div className="mt-7 space-y-3 border-t border-theme pt-5">
          <a
            href={tier.pdfFile}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[40px] w-full items-center justify-center gap-2 rounded-full border border-theme theme-card-muted px-4 py-2 text-xs font-semibold text-theme-muted transition-colors hover:border-[var(--dv-accent-ring)] hover:text-[var(--dv-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)]"
          >
            <FileText aria-hidden className="h-3.5 w-3.5" />
            <span>Pogledaj / preuzmi PDF ponudu</span>
          </a>

          <TraceButton
            type="button"
            variant={elevated || selected ? "primary" : "secondary"}
            size="lg"
            className="w-full"
            onClick={() => onChoose(tier)}
          >
            {selected ? "Izabran paket · Promeni / potvrdi" : "Izaberi paket"}
          </TraceButton>
        </div>
      </Card>
    </div>
  );
}
