"use client";

import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import Link from "next/link";

import { Card } from "@/components/ui/card";
import CtaButton from "@/components/ui/cta-button";
import {
  DISCIPLINE_ORDER,
  disciplineHref,
  disciplines,
} from "@/constants/disciplines";
import type { ServicePageContent } from "@/constants/services/types";

/**
 * Closing band plus internal linking across disciplines: framed with Enigma IT's
 * luminous hairline, ambient heading glow, and bordered sibling navigation cards.
 */
export default function ServiceFinalCta({
  content,
}: {
  content: ServicePageContent;
}) {
  const { finalCta, slug } = content;

  const index = DISCIPLINE_ORDER.indexOf(slug);
  const previous =
    DISCIPLINE_ORDER[
      (index - 1 + DISCIPLINE_ORDER.length) % DISCIPLINE_ORDER.length
    ];
  const next = DISCIPLINE_ORDER[(index + 1) % DISCIPLINE_ORDER.length];

  return (
    <section className="site-gutter theme-section relative border-t border-theme py-20 transition-theme sm:py-24">
      <div aria-hidden className="section-heading-glow" />
      <div className="site-container relative z-10 flex flex-col items-center gap-10">
        <Card
          cursorGlow
          className="flex w-full max-w-4xl flex-col items-center gap-5 px-6 py-10 text-center sm:px-12 sm:py-12"
        >
          <h2 className="max-w-3xl text-2xl leading-snug text-balance text-theme-primary md:text-3xl">
            {finalCta.title}
          </h2>
          <p className="max-w-2xl text-base leading-relaxed text-theme-muted">
            {finalCta.body}
          </p>
          <div className="flex flex-wrap justify-center gap-3 pt-2">
            {finalCta.ctas.map((cta) => {
              const isPrimary = (cta.variant ?? "primary") === "primary";
              return (
                <CtaButton
                  key={cta.href + cta.label}
                  href={cta.href}
                  variant={cta.variant ?? "primary"}
                  size="lg"
                >
                  {cta.label}
                  {isPrimary ? <ArrowUpRight className="h-4 w-4" aria-hidden /> : null}
                </CtaButton>
              );
            })}
          </div>
        </Card>

        <nav
          aria-label="Ostale usluge"
          className="grid w-full max-w-4xl gap-3 sm:grid-cols-2"
        >
          <Link
            href={disciplineHref(previous)}
            className="group flex items-center gap-3 rounded-[14px] border border-theme theme-card-muted px-5 py-3.5 text-left transition-colors duration-300 hover:border-[var(--card-trace)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--card-trace)]"
          >
            <ArrowLeft
              className="h-4 w-4 shrink-0 text-[var(--card-trace)] transition-transform duration-300 group-hover:-translate-x-1"
              aria-hidden
            />
            <span className="min-w-0">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-theme-muted">
                Prethodna usluga
              </span>
              <span className="mt-0.5 block truncate text-sm font-semibold text-theme-primary transition-colors group-hover:text-[var(--card-trace)]">
                {disciplines[previous].title}
              </span>
            </span>
          </Link>
          <Link
            href={disciplineHref(next)}
            className="group flex items-center justify-end gap-3 rounded-[14px] border border-theme theme-card-muted px-5 py-3.5 text-right transition-colors duration-300 hover:border-[var(--card-trace)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--card-trace)]"
          >
            <span className="min-w-0">
              <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-theme-muted">
                Sledeća usluga
              </span>
              <span className="mt-0.5 block truncate text-sm font-semibold text-theme-primary transition-colors group-hover:text-[var(--card-trace)]">
                {disciplines[next].title}
              </span>
            </span>
            <ArrowRight
              className="h-4 w-4 shrink-0 text-[var(--card-trace)] transition-transform duration-300 group-hover:translate-x-1"
              aria-hidden
            />
          </Link>
        </nav>
      </div>
    </section>
  );
}
