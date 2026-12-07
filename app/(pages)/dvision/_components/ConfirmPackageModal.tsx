"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Loader2, Send, X } from "lucide-react";

import { TraceButton } from "@/components/ui/trace-button";
import { cn } from "@/lib/utils";

import {
  type BillingPeriod,
  type Tier,
  computePricing,
  formatEu,
  meseci,
} from "./pricing-data";

type ConfirmPackageModalProps = {
  tier: Tier | null;
  period: BillingPeriod;
  submitting: boolean;
  error: string | null;
  onClose: () => void;
  onConfirm: (note: string) => void;
};

/**
 * Accessible frosted-glass confirmation dialog triggered when the client clicks
 * "Izaberi paket". Displays exact pricing breakdown, discount, and optional
 * message before recording to Convex and emailing office@enigmait.rs via Resend.
 */
export default function ConfirmPackageModal({
  tier,
  period,
  submitting,
  error,
  onClose,
  onConfirm,
}: ConfirmPackageModalProps) {
  const [note, setNote] = useState("");
  const cancelBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!tier) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    cancelBtnRef.current?.focus();

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !submitting) {
        onClose();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [tier, submitting, onClose]);

  if (!tier) return null;

  const calc = computePricing(tier, period);
  const periodTitle =
    period === "yearly"
      ? `Godišnje (${calc.months} ${meseci(calc.months)})`
      : `3 meseca`;

  return (
    <div
      data-dv-accent={tier.accent}
      role="dialog"
      aria-modal="true"
      aria-labelledby="dvision-confirm-title"
      className="fixed inset-0 z-[70] flex items-center justify-center p-4"
    >
      {/* Backdrop */}
      <div
        aria-hidden
        onClick={() => !submitting && onClose()}
        className="absolute inset-0 bg-black/65 backdrop-blur-md"
      />

      {/* Dialog shell */}
      <div className="relative z-10 w-full max-w-lg overflow-hidden rounded-[16px] border border-[var(--dv-accent-ring)] bg-card p-6 shadow-2xl sm:p-7">
        <span
          aria-hidden
          className="pointer-events-none absolute inset-x-0 top-0 h-[2px]"
          style={{
            background:
              "linear-gradient(90deg, transparent, var(--dv-accent), transparent)",
          }}
        />

        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.28em] text-[var(--dv-accent)]">
              <Check aria-hidden className="h-3.5 w-3.5" />
              Potvrda izbora
            </span>
            <h2
              id="dvision-confirm-title"
              data-display-font="off"
              className="mt-1.5 font-display text-xl font-bold text-theme-primary sm:text-2xl"
            >
              {tier.name} · {periodTitle}
            </h2>
          </div>

          <button
            type="button"
            disabled={submitting}
            onClick={onClose}
            aria-label="Zatvori prozor"
            className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-full border border-theme text-theme-muted transition-colors hover:text-theme-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)] disabled:opacity-50"
          >
            <X aria-hidden className="h-4 w-4" />
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-theme-muted">
          Da li ste sigurni da želite da izaberete ovaj paket? Potvrdom se vaš izbor beleži i automatski šalje našem timu na{" "}
          <span className="font-medium text-theme-primary">office@enigmait.rs</span>.
        </p>

        {/* Summary ledger */}
        <div className="dv-price-bay mt-5 space-y-2.5 p-4 text-sm">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-theme-muted">Brending</span>
            <span className="font-semibold tabular-nums text-theme-primary">
              {formatEu(calc.branding)} €
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-theme-muted">Sajt</span>
            <span className="font-semibold tabular-nums text-theme-primary">
              {formatEu(calc.website)} €
            </span>
          </div>
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-theme-muted">
              Marketing ({formatEu(calc.marketingMonthly)} €/mes × {calc.months}{" "}
              {meseci(calc.months)})
            </span>
            <span className="font-semibold tabular-nums text-theme-primary">
              {formatEu(calc.marketingTotal)} €
            </span>
          </div>

          <div className="border-t border-border/70 pt-3">
            <div className="flex items-baseline justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="text-sm tabular-nums text-theme-muted line-through">
                  {formatEu(calc.baseTotal)} €
                </span>
                <span className="rounded-full bg-[var(--dv-accent)] px-2 py-0.5 text-[10px] font-bold text-[var(--dv-accent-ink)]">
                  −{calc.discountPercent}%
                </span>
              </div>
              <span className="text-2xl font-bold tabular-nums text-[var(--dv-accent)]">
                {formatEu(calc.finalTotal)} €
              </span>
            </div>
            <p className="mt-1 text-right text-[11px] text-theme-muted">
              Ušteda {formatEu(calc.savings)} € · sve cene bez PDV-a
            </p>
          </div>
        </div>

        {/* Optional short client note */}
        <div className="float-field mt-4">
          <textarea
            id="dvision-confirm-note"
            rows={2}
            value={note}
            onChange={(e) => setNote(e.target.value)}
            disabled={submitting}
            placeholder=" "
            className="float-field-input min-h-[4.5rem]"
          />
          <label htmlFor="dvision-confirm-note" className="float-field-label">
            Kratka napomena ili pitanje (opciono)
          </label>
        </div>

        {error ? (
          <p
            role="alert"
            aria-live="polite"
            className="mt-3 rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2 text-xs font-medium text-rose-400"
          >
            {error}
          </p>
        ) : null}

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            ref={cancelBtnRef}
            type="button"
            disabled={submitting}
            onClick={onClose}
            className={cn(
              "inline-flex min-h-[44px] cursor-pointer items-center justify-center rounded-full border border-theme px-5 text-sm font-semibold text-theme-muted transition-colors hover:text-theme-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)] disabled:opacity-50"
            )}
          >
            Otkaži
          </button>

          <TraceButton
            type="button"
            variant="primary"
            size="lg"
            disabled={submitting}
            onClick={() => onConfirm(note)}
          >
            {submitting ? (
              <>
                <Loader2 aria-hidden className="h-4 w-4 animate-spin" />
                <span>Šalje se…</span>
              </>
            ) : (
              <>
                <span>Potvrdi izbor</span>
                <Send aria-hidden className="h-4 w-4" />
              </>
            )}
          </TraceButton>
        </div>
      </div>
    </div>
  );
}
