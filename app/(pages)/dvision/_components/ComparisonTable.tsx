"use client";

import { Fragment, useMemo, useState } from "react";
import { Check, Minus, SlidersHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  type BillingPeriod,
  type ComparisonCategory,
  type TierId,
  COMPARISON,
  TIERS,
  computePricing,
  formatEu,
} from "./pricing-data";

const CATEGORIES: ComparisonCategory[] = [
  "Brending",
  "Web sajt i platforma",
  "Marketing i sadržaj",
];

type ComparisonTableProps = {
  period: BillingPeriod;
  highlightedTier: TierId;
  confirmedTierId: TierId | null;
  onHighlightTier: (id: TierId) => void;
};

function Cell({
  value,
  highlighted,
}: {
  value: string | boolean;
  highlighted?: boolean;
}) {
  if (value === true) {
    return (
      <>
        <span
          className={cn(
            "mx-auto inline-flex h-6 w-6 items-center justify-center rounded-full",
            highlighted
              ? "bg-[var(--dv-accent-soft)] text-[var(--dv-accent)]"
              : "text-theme-primary"
          )}
        >
          <Check aria-hidden className="h-3.5 w-3.5 stroke-[2.4]" />
        </span>
        <span className="sr-only">Uključeno</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <Minus aria-hidden className="mx-auto h-4 w-4 text-theme-muted/35" />
        <span className="sr-only">Nije uključeno</span>
      </>
    );
  }
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold tabular-nums",
        highlighted
          ? "bg-[var(--dv-accent-soft)] text-[var(--dv-accent)]"
          : "border border-theme bg-transparent text-theme-muted"
      )}
    >
      {value}
    </span>
  );
}

/**
 * Responsive deliverable comparison:
 * - Mobile (< md): clean 3-tab tier switcher with stacked category cards (zero
 *   horizontal scroll glitches or sticky-column overlaps).
 * - Desktop (md+): full 3-column comparison table with interactive tier header
 *   selection and "Prikaži samo razlike" filter.
 */
export default function ComparisonTable({
  period,
  highlightedTier,
  confirmedTierId,
  onHighlightTier,
}: ComparisonTableProps) {
  const [onlyDiffs, setOnlyDiffs] = useState(false);

  const activeTierIndex = Math.max(
    0,
    TIERS.findIndex((t) => t.id === highlightedTier)
  );
  const activeTier = TIERS[activeTierIndex] ?? TIERS[1];

  const visibleRows = useMemo(() => {
    if (!onlyDiffs) return COMPARISON;
    return COMPARISON.filter((row) => {
      const [a, b, c] = row.values;
      return !(a === b && b === c);
    });
  }, [onlyDiffs]);

  const grouped = useMemo(
    () =>
      CATEGORIES.map((category) => ({
        category,
        rows: visibleRows.filter((r) => r.category === category),
      })).filter((g) => g.rows.length > 0),
    [visibleRows]
  );

  return (
    <div data-dv-accent={activeTier.accent} className="relative space-y-4">
      {/* Shared toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-xs font-medium text-theme-muted">
          Prikazano{" "}
          <span className="font-semibold tabular-nums text-theme-primary">
            {visibleRows.length}
          </span>{" "}
          od {COMPARISON.length} stavki
        </p>

        <button
          type="button"
          aria-pressed={onlyDiffs}
          onClick={() => setOnlyDiffs((prev) => !prev)}
          className={cn(
            "inline-flex min-h-[44px] cursor-pointer items-center gap-2 rounded-full border px-4 py-2 text-xs font-semibold transition-colors",
            "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-background",
            onlyDiffs
              ? "border-[var(--dv-accent-ring)] bg-[var(--dv-accent-soft)] text-[var(--dv-accent)]"
              : "border-theme theme-card-muted text-theme-muted hover:text-theme-primary"
          )}
        >
          <SlidersHorizontal aria-hidden className="h-3.5 w-3.5" />
          <span>Prikaži samo razlike</span>
        </button>
      </div>

      {/* MOBILE VIEW (< md): native tier tabs + stacked list (no horizontal scroll!) */}
      <div className="space-y-4 md:hidden">
        <div
          role="tablist"
          aria-label="Izaberi paket za pregled stavki"
          className="grid grid-cols-3 gap-1.5 rounded-[14px] border border-theme theme-card-muted p-1.5"
        >
          {TIERS.map((tier) => {
            const active = tier.id === activeTier.id;
            const calc = computePricing(tier, period);
            return (
              <button
                key={tier.id}
                type="button"
                role="tab"
                aria-selected={active}
                data-dv-accent={tier.accent}
                onClick={() => onHighlightTier(tier.id)}
                className={cn(
                  "flex min-h-[54px] cursor-pointer flex-col items-center justify-center rounded-[10px] border px-2 py-2 text-center transition-colors",
                  "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)]",
                  active
                    ? "border-[var(--dv-accent-ring)] bg-[var(--dv-accent-soft)]"
                    : "border-transparent bg-transparent hover:bg-muted/40"
                )}
              >
                <span className="flex items-center gap-1">
                  <span
                    className={cn(
                      "font-display text-xs font-bold tracking-[0.04em]",
                      active ? "text-[var(--dv-accent)]" : "text-theme-primary"
                    )}
                  >
                    {tier.name}
                  </span>
                  {confirmedTierId === tier.id ? (
                    <Check
                      aria-hidden
                      className="h-3 w-3 text-[var(--dv-accent)]"
                    />
                  ) : null}
                </span>
                <span className="mt-0.5 text-[11px] font-semibold tabular-nums text-theme-muted">
                  {formatEu(calc.finalTotal)} €
                </span>
              </button>
            );
          })}
        </div>

        <div
          role="tabpanel"
          className="relative overflow-hidden rounded-[14px] border border-theme theme-card shadow-theme"
        >
          <span aria-hidden className="ui-card-hairline" />
          {grouped.map((group) => (
            <div key={group.category} className="border-b border-theme/60 last:border-b-0">
              <div className="bg-muted/40 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.18em] text-theme-primary">
                {group.category}
              </div>
              <ul className="divide-y divide-border/45">
                {group.rows.map((row) => {
                  const val = row.values[activeTierIndex];
                  const included = val !== false;
                  return (
                    <li
                      key={row.label}
                      className="flex items-center justify-between gap-3 px-4 py-3"
                    >
                      <span
                        className={cn(
                          "text-sm leading-snug",
                          included ? "text-theme-primary" : "text-theme-muted/65"
                        )}
                      >
                        {row.label}
                      </span>
                      <span className="shrink-0">
                        <Cell value={val} highlighted={included} />
                      </span>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* DESKTOP VIEW (md+): full 3-column comparison table */}
      <div className="relative hidden overflow-hidden rounded-[14px] border border-theme theme-card shadow-theme transition-theme md:block">
        <span aria-hidden className="ui-card-hairline" />
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b border-theme">
              <th
                scope="col"
                className="px-6 py-4 align-bottom text-[11px] font-semibold uppercase tracking-[0.18em] text-theme-muted"
              >
                Obim isporuke
              </th>
              {TIERS.map((tier) => {
                const isActive = tier.id === activeTier.id;
                const calc = computePricing(tier, period);
                return (
                  <th
                    key={tier.id}
                    scope="col"
                    data-dv-accent={tier.accent}
                    className={cn(
                      "w-[150px] px-4 py-4 text-center align-bottom transition-colors lg:w-[175px]",
                      isActive && "bg-[var(--dv-accent-soft)]"
                    )}
                  >
                    <button
                      type="button"
                      aria-pressed={isActive}
                      onClick={() => onHighlightTier(tier.id)}
                      className="group/col mx-auto flex cursor-pointer flex-col items-center gap-1 rounded-lg px-2 py-1 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)]"
                    >
                      <span className="flex items-center gap-1.5">
                        <span
                          className={cn(
                            "font-display text-sm font-bold tracking-[0.04em] transition-colors",
                            isActive
                              ? "text-[var(--dv-accent)]"
                              : "text-theme-primary group-hover/col:text-[var(--dv-accent)]"
                          )}
                        >
                          {tier.name}
                        </span>
                        {confirmedTierId === tier.id ? (
                          <Check
                            aria-hidden
                            className="h-3.5 w-3.5 text-[var(--dv-accent)]"
                          />
                        ) : null}
                      </span>
                      <span className="text-[11px] font-semibold tabular-nums text-theme-muted">
                        {formatEu(calc.finalTotal)} €
                      </span>
                    </button>
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {grouped.map((group) => (
              <Fragment key={group.category}>
                <tr className="border-b border-theme/60 bg-muted/40">
                  <th
                    colSpan={4}
                    scope="colgroup"
                    className="px-6 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-theme-primary"
                  >
                    {group.category}
                  </th>
                </tr>
                {group.rows.map((row) => (
                  <tr
                    key={row.label}
                    className="border-b border-theme/45 transition-colors last:border-b-0 hover:bg-muted/25"
                  >
                    <th
                      scope="row"
                      className="px-6 py-3.5 text-sm font-normal text-theme-muted"
                    >
                      {row.label}
                    </th>
                    {row.values.map((value, index) => {
                      const tier = TIERS[index];
                      const isActive = tier.id === activeTier.id;
                      return (
                        <td
                          key={tier.id}
                          data-dv-accent={tier.accent}
                          className={cn(
                            "px-4 py-3.5 text-center align-middle transition-colors",
                            isActive && "bg-[var(--dv-accent-soft)]"
                          )}
                        >
                          <Cell value={value} highlighted={isActive} />
                        </td>
                      );
                    })}
                  </tr>
                ))}
              </Fragment>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
