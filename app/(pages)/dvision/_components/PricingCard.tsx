"use client";

import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";

import { Card } from "@/components/ui/card";
import CtaButton from "@/components/ui/cta-button";
import { TraceButton } from "@/components/ui/trace-button";
import { cn } from "@/lib/utils";

import AnimatedPrice from "./AnimatedPrice";
import { detailSlug } from "./detail-data";
import {
  type AccentKey,
  type BillingPeriod,
  type Tier,
  LAUNCH_MONTHS,
  retainerMonthly,
  RETAINER_MONTHLY,
  YEARLY_FREE_MONTHS,
} from "./pricing-data";

/**
 * Per-tier accent treatment. Each plan gets its own colour on the colour ramp
 * (sky → cyan → violet) so the row reads as a ladder: Starter calm, Pro the
 * brand-coloured recommendation, Ultra the premium "best value" peak. Classes
 * are written out in full (never interpolated) so Tailwind can see them.
 *
 * `ringSelected` is the stronger gradient the hairline ring switches to once a
 * plan is chosen, so "Izabran" reads at a glance without adding a new layer.
 */
const ACCENT: Record<
  AccentKey,
  {
    bar: string;
    check: string;
    dot: string;
    badge: string;
    ring: string;
    ringSelected: string;
    glow: string;
    discount: string;
  }
> = {
  sky: {
    bar: "from-sky-400 via-sky-400/40 to-sky-400/0",
    check: "text-sky-400",
    dot: "bg-sky-400",
    badge: "bg-sky-400 text-[#04121f] shadow-[0_10px_28px_-10px_rgba(56,189,248,0.85)]",
    ring: "from-sky-400/35 via-sky-400/12 to-sky-400/0",
    ringSelected: "from-sky-400/80 via-sky-400/45 to-sky-400/20",
    glow: "",
    discount: "bg-sky-400 text-[#04121f]",
  },
  cyan: {
    bar: "from-cyan-400 via-cyan-400/40 to-cyan-400/0",
    check: "text-cyan-400",
    dot: "bg-cyan-400",
    badge: "bg-cyan-400 text-[#06121f] shadow-[0_10px_28px_-10px_rgba(34,211,238,0.8)]",
    ring: "from-cyan-400/60 via-cyan-400/20 to-cyan-400/5",
    ringSelected: "from-cyan-400/90 via-cyan-400/55 to-cyan-400/25",
    glow: "bg-cyan-400/10",
    discount: "bg-cyan-400 text-[#06121f]",
  },
  violet: {
    bar: "from-violet-400 via-violet-400/40 to-violet-400/0",
    check: "text-violet-400",
    dot: "bg-violet-400",
    badge: "bg-violet-400 text-[#15051f] shadow-[0_10px_28px_-10px_rgba(167,139,250,0.85)]",
    ring: "from-violet-400/60 via-violet-400/20 to-violet-400/5",
    ringSelected: "from-violet-400/90 via-violet-400/55 to-violet-400/25",
    glow: "bg-violet-400/10",
    discount: "bg-violet-400 text-[#15051f]",
  },
};

type PricingCardProps = {
  tier: Tier;
  period: BillingPeriod;
  /** This plan is the one the visitor picked ("Izaberi paket"). */
  selected?: boolean;
  /** Called with the tier id when the visitor picks this plan. */
  onSelect?: (id: string) => void;
};

export default function PricingCard({
  tier,
  period,
  selected = false,
  onSelect,
}: PricingCardProps) {
  const a = ACCENT[tier.accent];
  // Pro and Ultra carry a badge; both get the full ring + glow treatment.
  // Starter stays calm — accent ring and checks, no glow, no badge.
  const elevated = Boolean(tier.badge);
  const isYearly = period === "yearly";

  return (
    <div
      className={cn(
        "relative h-full",
        // The recommended plan sits a touch larger than its neighbours so the
        // row reads as a ladder the eye climbs toward.
        tier.featured && "lg:scale-[1.04]",
        selected && "z-20"
      )}
    >
      <div
        aria-hidden
        className={cn(
          "absolute -inset-px rounded-[15px] bg-gradient-to-b",
          selected ? a.ringSelected : a.ring
        )}
      />
      {elevated && a.glow ? (
        <div
          aria-hidden
          className={cn("absolute -inset-3 rounded-[22px] blur-2xl", a.glow)}
        />
      ) : null}

      {tier.badge ? (
        <span
          className={cn(
            "absolute -top-3.5 left-1/2 z-20 -translate-x-1/2 whitespace-nowrap rounded-full px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.16em]",
            a.badge
          )}
        >
          {tier.badge}
        </span>
      ) : null}

      {selected ? (
        <span
          className={cn(
            "discount-pop absolute -right-2 -top-3 z-30 flex items-center gap-1 rounded-full px-2.5 py-1 text-[11px] font-bold",
            a.discount
          )}
        >
          <Check aria-hidden className="h-3 w-3" />
          Izabran
        </span>
      ) : null}

      <Card cursorGlow className="relative z-10 flex h-full flex-col p-7">
        <span
          aria-hidden
          className={cn("-mx-7 -mt-7 mb-6 block h-1.5 bg-gradient-to-r", a.bar)}
        />

        <div className="flex items-center gap-2">
          <h3 className="text-lg font-bold tracking-tight text-theme-primary">{tier.name}</h3>
          <span aria-hidden className={cn("h-1.5 w-1.5 rounded-full", a.dot)} />
        </div>
        <p className="mt-2 text-sm leading-relaxed text-theme-muted">{tier.tagline}</p>

        {/* The transparent split: one-time setup and the *monthly* retainer,
            each given the same visual weight. No aggregated total — the two
            numbers are the story. Switching to yearly counts the retainer down
            to the discounted effective rate; the −17% lives on the toggle. */}
        <div className="mt-6">
          <div className="space-y-3.5">
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.13em] text-theme-muted">
                Setup fee · jednokratno
              </span>
              <span className="flex items-baseline gap-1 whitespace-nowrap">
                <AnimatedPrice
                  value={tier.oneTime}
                  reserve={tier.oneTime}
                  className="text-3xl font-bold leading-none tracking-tight text-theme-primary"
                />
                <span className="text-lg font-semibold text-theme-muted">€</span>
              </span>
            </div>
            <div className="flex items-center justify-between gap-3">
              <span className="text-[11px] font-semibold uppercase tracking-[0.13em] text-theme-muted">
                Marketing retainer · mesečno
              </span>
              {tier.hasRetainer ? (
                <span className="flex items-baseline gap-1 whitespace-nowrap">
                  <AnimatedPrice
                    value={retainerMonthly(period)}
                    reserve={RETAINER_MONTHLY}
                    className="text-3xl font-bold leading-none tracking-tight text-theme-primary"
                  />
                  <span className="text-lg font-semibold text-theme-muted">€</span>
                </span>
              ) : (
                <span className="text-3xl font-bold leading-none tracking-tight text-theme-muted">
                  —
                </span>
              )}
            </div>
          </div>
          <p className="mt-2.5 text-[11px] leading-snug text-theme-muted">
            {tier.hasRetainer ? (
              isYearly
                ? `${YEARLY_FREE_MONTHS} meseca besplatna · plaća se odjednom · launch + growth faza`
                : `min. ${LAUNCH_MONTHS} meseca`
            ) : (
              <>Bez mesečne obaveze — sve u setup fee-u.</>
            )}
          </p>
        </div>

        <ul className="mt-6 flex-1 space-y-3 border-t border-theme pt-6">
          {tier.features.map((feature) => (
            <li key={feature} className="flex gap-3 text-sm leading-relaxed text-theme-muted">
              <Check aria-hidden className={cn("mt-0.5 h-4 w-4 shrink-0", a.check)} />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="mt-7">
          {selected ? (
            <CtaButton
              href={`/contact?paket=${tier.id}`}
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
          <Link
            href={`/dvision/paket/${detailSlug(tier.id, period)}`}
            className="mt-3 flex items-center justify-center gap-1.5 rounded-full text-xs font-medium text-theme-muted transition-colors hover:text-theme-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            Detaljno o paketu
            <ArrowRight aria-hidden className="h-3.5 w-3.5" />
          </Link>
        </div>
      </Card>
    </div>
  );
}