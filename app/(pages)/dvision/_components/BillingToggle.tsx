"use client";

import type { KeyboardEvent } from "react";

import { cn } from "@/lib/utils";

import {
  type BillingPeriod,
  LAUNCH_DISCOUNT_PERCENT,
  YEARLY_DISCOUNT_PERCENT,
} from "./pricing-data";

const OPTIONS: { id: BillingPeriod; label: string; discount: number }[] = [
  { id: "launch", label: "3 meseca", discount: LAUNCH_DISCOUNT_PERCENT },
  { id: "yearly", label: "Godišnje", discount: YEARLY_DISCOUNT_PERCENT },
];

type BillingToggleProps = {
  value: BillingPeriod;
  onChange: (period: BillingPeriod) => void;
  className?: string;
};

/**
 * Two-segment frosted glass billing switch:
 * - "3 meseca" (−10% paketni popust)
 * - "Godišnje" (12 meseci · −20% popust)
 */
export default function BillingToggle({
  value,
  onChange,
  className,
}: BillingToggleProps) {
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
            <span
              aria-hidden
              className={cn(
                "discount-pop absolute -right-1.5 -top-2.5 z-20 rounded-full px-2 py-0.5 text-[10px] font-bold leading-none",
                option.id === "yearly"
                  ? "bg-[var(--dv-accent)] text-[var(--dv-accent-ink)] shadow-[0_6px_16px_-4px_var(--dv-accent-glow)]"
                  : "border border-[var(--dv-accent-ring)] bg-card text-[var(--dv-accent)]"
              )}
            >
              −{option.discount}%
            </span>
          </button>
        );
      })}
    </div>
  );
}
