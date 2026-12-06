"use client";

import { cn } from "@/lib/utils";

import { type BillingPeriod, YEARLY_DISCOUNT_PERCENT } from "./pricing-data";

const OPTIONS: { id: BillingPeriod; label: string }[] = [
  { id: "launch", label: "3 meseca" },
  { id: "yearly", label: "Godišnje" },
];

type BillingToggleProps = {
  value: BillingPeriod;
  onChange: (period: BillingPeriod) => void;
  className?: string;
};

/**
 * The billing-period switch: a two-segment control with one sliding pill.
 *
 * The pill is a single absolutely-positioned element translated by its own
 * width, so the motion is one transform - no per-segment layout, no width
 * animation. State is React's (`value`); the slide is pure CSS on top of it,
 * which means clicking back and forth faster than the slide simply retargets
 * the transform instead of desyncing from a real state.
 *
 * The yearly segment carries a persistent −17% badge: the discount is the
 * reason to choose yearly, so it lives on the switch itself rather than being
 * buried inside each card.
 */
export default function BillingToggle({ value, onChange, className }: BillingToggleProps) {
  const activeIndex = Math.max(
    0,
    OPTIONS.findIndex((option) => option.id === value)
  );

  return (
    <div
      role="group"
      aria-label="Period saradnje"
      className={cn(
        "relative inline-flex items-stretch rounded-full border border-theme theme-card-muted p-1 transition-theme",
        className
      )}
    >
      <span
        aria-hidden
        className="absolute bottom-1 left-1 top-1 w-[calc(50%-0.25rem)] rounded-full border border-cyan-400/40 bg-cyan-400/15 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {OPTIONS.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(option.id)}
            className={cn(
              "relative z-10 flex-1 whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              active ? "text-cyan-400" : "text-theme-muted hover:text-theme-primary"
            )}
          >
            {option.label}
            {option.id === "yearly" ? (
              <span
                aria-hidden
                className="discount-pop absolute -right-1.5 -top-2.5 z-20 rounded-full bg-cyan-400 px-1.5 py-0.5 text-[10px] font-bold leading-none text-[#06121f] shadow-[0_4px_14px_-4px_rgba(34,211,238,0.9)]"
              >
                −{YEARLY_DISCOUNT_PERCENT}%
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}