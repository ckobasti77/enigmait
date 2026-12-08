"use client";

import { useActionState, useState } from "react";
import { Eye, EyeOff, Lock, ArrowRight } from "lucide-react";

import { Card } from "@/components/ui/card";
import { TraceButton } from "@/components/ui/trace-button";

import { unlockDvisionAction, type UnlockState } from "../actions";

const initialState: UnlockState = { status: "idle", message: "" };

export default function DvisionPasswordGate() {
  const [state, formAction, isPending] = useActionState(
    unlockDvisionAction,
    initialState
  );
  const [showPassword, setShowPassword] = useState(false);

  return (
    <section
      data-dv-accent="cyan"
      className="no-reveal site-gutter theme-section relative flex min-h-[82svh] items-center justify-center py-28 transition-theme"
    >
      <div className="section-heading-glow" aria-hidden />

      <div className="site-container relative z-10 flex justify-center">
        <Card
          cursorGlow
          className="w-full max-w-md p-7 sm:p-9"
        >
          <div className="flex flex-col items-center text-center">
            <span className="icon-orb flex h-12 w-12 items-center justify-center rounded-full">
              <Lock aria-hidden className="h-5 w-5" />
            </span>

            <span className="mt-5 text-[11px] font-semibold uppercase tracking-[0.42em] text-[var(--dv-accent)]">
              Enigma IT · Privatna ponuda
            </span>

            <h1 className="mt-3 text-2xl text-balance text-theme-primary sm:text-3xl">
              DVision ponuda
            </h1>

            <p className="mt-2.5 text-sm leading-relaxed text-theme-muted">
              Ova stranica je zaštićena šifrom. Unesite pristupnu šifru koju ste dobili za pregled paketa i ponude.
            </p>
          </div>

          <form action={formAction} className="mt-7 space-y-4">
            <div className="float-field float-field--center-rest">
              <input
                id="dvision-password"
                name="password"
                type={showPassword ? "text" : "password"}
                required
                autoComplete="current-password"
                placeholder=" "
                className="float-field-input pr-11"
              />
              <label htmlFor="dvision-password" className="float-field-label">
                Pristupna šifra
              </label>
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                aria-label={showPassword ? "Sakrij šifru" : "Prikaži šifru"}
                className="absolute right-2.5 top-1/2 flex h-9 w-9 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full text-theme-muted transition-colors hover:text-theme-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)]"
              >
                {showPassword ? (
                  <EyeOff aria-hidden className="h-4 w-4" />
                ) : (
                  <Eye aria-hidden className="h-4 w-4" />
                )}
              </button>
            </div>

            {state.status === "error" ? (
              <p
                role="alert"
                aria-live="polite"
                className="rounded-xl border border-rose-500/35 bg-rose-500/10 px-3.5 py-2.5 text-xs font-medium text-rose-400"
              >
                {state.message}
              </p>
            ) : null}

            <TraceButton
              type="submit"
              variant="primary"
              size="lg"
              disabled={isPending}
              className="w-full"
            >
              <span>{isPending ? "Provera…" : "Otvori ponudu"}</span>
              <ArrowRight aria-hidden className="h-4 w-4" />
            </TraceButton>
          </form>
        </Card>
      </div>
    </section>
  );
}
