"use client";

import { Fragment, useMemo, useState } from "react";
import { Check, Minus, MoveHorizontal, SlidersHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";

import {
  type BillingPeriod,
  type ComparisonCategory,
  type TierId,
  COMPARISON,
  TIERS,
  formatEu,
  retainerMonthly,
} from "./pricing-data";

const CATEGORIES: ComparisonCategory[] = [
  "Brending i identitet",
  "Launch foundation",
  "Marketing, QA i rast",
];

type ComparisonTableProps = {
  period: BillingPeriod;
  selectedTier: string | null;
  onSelectTier?: (id: TierId) => void;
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
 * Interactive deliverable matrix: grouped by launch stage, filterable to
 * differences only, with the highlighted column dynamically synced to the
 * visitor's selected tier (defaulting to Pro).
 */
export default function ComparisonTable({
  period,
  selectedTier,
  onSelectTier,
}: ComparisonTableProps) {
  const [onlyDiffs, setOnlyDiffs] = useState(false);

  const activeTierId: TierId =
    selectedTier === "starter" ||
    selectedTier === "pro" ||
    selectedTier === "ultra"
      ? selectedTier
      : "pro";

  const activeAccent =
    TIERS.find((t) => t.id === activeTierId)?.accent ?? "cyan";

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
    <div data-dv-accent={activeAccent} className="relative space-y-4">
      {/* Toolbar */}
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

      {/* Table shell matching Enigma IT card geometry (--surface-radius = 14px) */}
      <div className="relative overflow-x-auto rounded-[14px] border border-theme theme-card shadow-theme transition-theme">
        <span aria-hidden className="ui-card-hairline" />
        <table className="w-full min-w-[600px] border-collapse text-left">
          <thead>
            <tr className="border-b border-theme">
              <th
                scope="col"
                className="sticky left-0 z-20 bg-card px-4 py-4 align-bottom text-[11px] font-semibold uppercase tracking-[0.18em] text-theme-muted sm:px-6"
              >
                Obim isporuke
              </th>
              {TIERS.map((tier) => {
                const isActive = tier.id === activeTierId;
                return (
                  <th
                    key={tier.id}
                    scope="col"
                    data-dv-accent={tier.accent}
                    className={cn(
                      "px-3 py-4 text-center align-bottom transition-colors sm:px-4",
                      isActive && "bg-[var(--dv-accent-soft)]"
                    )}
                  >
                    <button
                      type="button"
                      aria-pressed={selectedTier === tier.id}
                      onClick={() => onSelectTier?.(tier.id)}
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
                        {selectedTier === tier.id ? (
                          <Check
                            aria-hidden
                            className="h-3.5 w-3.5 text-[var(--dv-accent)]"
                          />
                        ) : null}
                      </span>
                      <span className="text-[11px] font-medium tabular-nums text-theme-muted">
                        {formatEu(tier.oneTime)} €
                        {tier.hasRetainer
                          ? ` + ${formatEu(retainerMonthly(period))} €/mes`
                          : ""}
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
                    className="sticky left-0 z-10 px-4 py-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-theme-primary sm:px-6"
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
                      className="sticky left-0 z-10 bg-card px-4 py-3.5 text-sm font-normal text-theme-muted sm:px-6"
                    >
                      {row.label}
                    </th>
                    {row.values.map((value, index) => {
                      const tier = TIERS[index];
                      const isActive = tier.id === activeTierId;
                      return (
                        <td
                          key={tier.id}
                          data-dv-accent={tier.accent}
                          className={cn(
                            "px-3 py-3.5 text-center align-middle transition-colors sm:px-4",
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

      {/* Mobile-only scroll affordance */}
      <p className="flex items-center justify-center gap-1.5 text-center text-xs text-theme-muted sm:hidden">
        <MoveHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden />
        Prevuci za poređenje planova
      </p>
    </div>
  );
}
