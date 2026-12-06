import { Check, Minus, MoveHorizontal } from "lucide-react";

import { cn } from "@/lib/utils";

import { COMPARISON, TIERS } from "./pricing-data";

function Cell({ value, featured }: { value: string | boolean; featured?: boolean }) {
  if (value === true) {
    return (
      <>
        <Check
          aria-hidden
          className={cn("mx-auto h-4 w-4", featured ? "text-cyan-400" : "text-theme-primary")}
        />
        <span className="sr-only">Uključeno</span>
      </>
    );
  }
  if (value === false) {
    return (
      <>
        <Minus aria-hidden className="mx-auto h-4 w-4 text-theme-muted/40" />
        <span className="sr-only">Nije uključeno</span>
      </>
    );
  }
  return (
    <span className={cn("text-xs font-semibold", featured ? "text-cyan-400" : "text-theme-muted")}>
      {value}
    </span>
  );
}

/**
 * The detailed cenovnik: one row per deliverable, one column per plan. A real
 * table (rules and all - the house exception for data), with the recommended
 * plan's column carried in a faint cyan wash so the eye lands on it first.
 */
export default function ComparisonTable() {
  return (
    <div className="relative">
      <div className="overflow-x-auto rounded-[14px] border border-theme theme-card transition-theme">
        <table className="w-full min-w-[560px] border-collapse text-left">
        <thead>
          <tr className="border-b border-theme">
            <th
              scope="col"
              className="sticky left-0 z-20 bg-card px-4 py-4 text-[11px] font-semibold uppercase tracking-[0.18em] text-theme-muted sm:px-6"
            >
              Uključeno
            </th>
            {TIERS.map((tier) => (
              <th
                key={tier.id}
                scope="col"
                className={cn(
                  "px-3 py-4 text-center text-sm font-bold sm:px-4",
                  tier.featured ? "text-cyan-400" : "text-theme-primary"
                )}
              >
                {tier.name}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {COMPARISON.map((row) => (
            <tr key={row.label} className="border-b border-theme/50 last:border-b-0">
              <th
                scope="row"
                className="sticky left-0 z-10 bg-card px-4 py-3 text-sm font-normal text-theme-muted sm:px-6"
              >
                {row.label}
              </th>
              {row.values.map((value, index) => (
                <td
                  key={index}
                  className={cn(
                    "px-3 py-3 text-center align-middle sm:px-4",
                    index === 1 && "bg-cyan-400/[0.05]"
                  )}
                >
                  <Cell value={value} featured={index === 1} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      </div>
      {/* Mobile-only scroll affordance: the plan columns sit past the fold and
          the feature column fills the viewport, so a right-edge fade has nothing
          to fade over. An explicit swipe hint is the reliable cue instead. The
          table only overflows below the sm breakpoint, hence sm:hidden. */}
      <p className="mt-2.5 flex items-center justify-center gap-1.5 text-center text-xs text-theme-muted sm:hidden">
        <MoveHorizontal className="h-3.5 w-3.5 shrink-0" aria-hidden />
        Prevuci za poređenje planova
      </p>
    </div>
  );
}
