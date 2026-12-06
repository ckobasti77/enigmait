"use client";

import type { KeyboardEvent } from "react";

import { cn } from "@/lib/utils";

import { type BillingPeriod, YEARLY_DISCOUNT_PERCENT } from "./pricing-data";

const OPTIONS: { id: BillingPeriod; label: string; hint: string }[] = [
  { id: "launch", label: "3 meseca", hint: "Launch sprint" },
  { id: "yearly", label: "Godišnje", hint: "Launch + growth" },
];

type BillingToggleProps = {
  value: BillingPeriod;
  onChange: (period: BillingPeriod) => void;
  className?: string;
};

/**
 * The billing-period switch: a two-segment frosted glass instrument with a
 * spring-driven sliding pill.
 *
 * Uses `radiogroup` / `radio` semantics with Left/Right arrow navigation.
 * The pill is a single absolutely-positioned element translated by its own
 * width (`translateX(0% | 100%)`), so rapid clicks simply retarget one GPU
 * transform without layout reflow.
 *
 * The yearly segment carries a persistent −17% badge powered by `--dv-accent*`
 * so contrast stays WCAG-AA across light paper, dark midnight, and alt mood.
 */
export default function BillingToggle({ value, onChange, className }: BillingToggleProps) {
  const activeIndex = Math.max(
    0,
    OPTIONS.findIndex((option) => option.id === value)
  );

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
      event.preventDefault();
      const nextIndex = (activeIndex + 1) % OPTIONS.length;
      onChange(OPTIONS[nextIndex].id);
    }
  };

  return (
    <div
      data-dv-accent="cyan"
      role="radiogroup"
      aria-label="Period saradnje"
      onKeyDown={handleKeyDown}
      className={cn("dv-toggle-shell transition-theme", className)}
    >
      <span
        aria-hidden
        className="dv-toggle-thumb"
        style={{ transform: `translateX(${activeIndex * 100}%)` }}
      />
      {OPTIONS.map((option) => {
        const active = option.id === value;
        return (
          <button
            key={option.id}
            type="button"
            role="radio"
            aria-checked={active}
            tabIndex={active ? 0 : -1}
            onClick={() => onChange(option.id)}
            className={cn(
              "relative z-10 flex min-h-[44px] flex-1 cursor-pointer items-center justify-center whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-semibold transition-colors duration-200",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              active
                ? "text-[var(--dv-accent)]"
                : "text-theme-muted hover:text-theme-primary"
            )}
          >
            <span>{option.label}</span>
            {option.id === "yearly" ? (
              <span
                aria-hidden
                className="discount-pop absolute -right-2 -top-2.5 z-20 rounded-full bg-[var(--dv-accent)] px-2 py-0.5 text-[10px] font-bold leading-none text-[var(--dv-accent-ink)] shadow-[0_6px_16px_-4px_var(--dv-accent-glow)]"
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
