"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, ArrowRight, Check, Download } from "lucide-react";
import Link from "next/link";

import AutoTypingConsole from "@/components/ui/auto-typing-console";
import { Card, RevealCard } from "@/components/ui/card";
import CtaButton from "@/components/ui/cta-button";
import { cn } from "@/lib/utils";

import {
  type PackageDetail,
  type PackageSlug,
  detailSlug,
} from "./detail-data";
import {
  TIERS,
  YEARLY_DISCOUNT_PERCENT,
  formatEu,
  meseci,
} from "./pricing-data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

type PackageDetailViewProps = {
  detail: PackageDetail;
};

export default function PackageDetailView({ detail }: PackageDetailViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const pdfHref = `/assets/downloads/${detail.pdfBase}.pdf`;
  const contactHref = `/contact?paket=${detail.slug}`;

  // Sibling billing-period slugs for Pro / Ultra instant switching
  const hasPeriodSwitch = detail.period !== null;
  const launchSiblingSlug: PackageSlug | null = hasPeriodSwitch
    ? detailSlug(detail.tierId, "launch")
    : null;
  const yearlySiblingSlug: PackageSlug | null = hasPeriodSwitch
    ? detailSlug(detail.tierId, "yearly")
    : null;

  useGSAP(
    () => {
      const reduce =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.from("[data-hero]", {
        opacity: 0,
        y: 22,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.1,
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 26,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });

      // Scrubbed vertical spine fill matching Enigma IT's homepage Timeline
      const spineTrack = rootRef.current?.querySelector(".dv-spine");
      const spineFill = rootRef.current?.querySelector(".dv-spine-fill");
      if (spineTrack && spineFill) {
        gsap.fromTo(
          spineFill,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: {
              trigger: spineTrack,
              start: "top 72%",
              end: "bottom 65%",
              scrub: true,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>("[data-phase]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 22,
          duration: 0.65,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 86%", once: true },
        });
      });
    },
    { scope: rootRef }
  );

  const includedGridCols =
    detail.included.length === 4
      ? "md:grid-cols-2"
      : detail.included.length >= 3
        ? "md:grid-cols-3"
        : "md:grid-cols-2";

  return (
    // Own GSAP entrance system + RevealCard border traces — `no-reveal` opts
    // the subtree out of the site-wide word-by-word controller.
    <div ref={rootRef} className="no-reveal" data-dv-accent={detail.accent}>
      {/* Hero */}
      <section className="site-gutter theme-section relative pt-28 pb-16 transition-theme sm:pt-32 sm:pb-20">
        <div className="section-heading-glow" aria-hidden />
        <div className="site-container relative z-10">
          {/* Breadcrumb */}
          <nav
            data-hero
            aria-label="Putanja"
            className="mx-auto mb-8 flex max-w-3xl items-center justify-center gap-2 text-xs text-theme-muted"
          >
            <Link
              href="/dvision"
              className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full px-2.5 font-medium transition-colors hover:text-[var(--dv-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)]"
            >
              <ArrowLeft aria-hidden className="h-3.5 w-3.5" />
              <span>Cenovnik</span>
            </Link>
            <span aria-hidden className="opacity-40">
              /
            </span>
            <span className="font-semibold text-theme-primary">{detail.name}</span>
          </nav>

          <div className="mx-auto max-w-3xl text-center">
            <div
              data-hero
              className="flex flex-wrap items-center justify-center gap-3"
            >
              <span className="text-xs font-semibold uppercase tracking-[0.45em] text-[var(--dv-accent)]">
                {detail.eyebrow}
              </span>
              {detail.badge ? (
                <span className="rounded-full bg-[var(--dv-accent)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[var(--dv-accent-ink)] shadow-[0_10px_28px_-8px_var(--dv-accent-glow)]">
                  {detail.badge}
                </span>
              ) : null}
            </div>

            <AutoTypingConsole
              as="h1"
              text={detail.name}
              className="mt-5 text-center text-4xl text-balance md:text-5xl"
            />

            <p
              data-hero
              className="mx-auto mt-5 max-w-2xl text-lg font-medium leading-snug text-theme-primary/90 md:text-xl"
            >
              {detail.tagline}
            </p>

            <p
              data-hero
              className="mx-auto mt-3.5 max-w-2xl text-base leading-relaxed text-theme-muted"
            >
              {detail.summary}
            </p>

            {/* Instant 3-month ↔ Yearly switcher for Pro & Ultra */}
            {hasPeriodSwitch && launchSiblingSlug && yearlySiblingSlug ? (
              <div data-hero className="mt-8 flex justify-center">
                <div
                  role="navigation"
                  aria-label="Period saradnje za ovaj paket"
                  className="dv-toggle-shell transition-theme"
                >
                  <span
                    aria-hidden
                    className="dv-toggle-thumb"
                    style={{
                      transform: `translateX(${detail.period === "yearly" ? 100 : 0}%)`,
                    }}
                  />
                  <Link
                    href={`/dvision/paket/${launchSiblingSlug}`}
                    aria-current={detail.period === "launch" ? "page" : undefined}
                    className={cn(
                      "relative z-10 flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-semibold transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)]",
                      detail.period === "launch"
                        ? "text-[var(--dv-accent)]"
                        : "text-theme-muted hover:text-theme-primary"
                    )}
                  >
                    3 meseca
                  </Link>
                  <Link
                    href={`/dvision/paket/${yearlySiblingSlug}`}
                    aria-current={detail.period === "yearly" ? "page" : undefined}
                    className={cn(
                      "relative z-10 flex min-h-[44px] flex-1 items-center justify-center whitespace-nowrap rounded-full px-6 py-2.5 text-sm font-semibold transition-colors",
                      "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)]",
                      detail.period === "yearly"
                        ? "text-[var(--dv-accent)]"
                        : "text-theme-muted hover:text-theme-primary"
                    )}
                  >
                    Godišnje
                    <span
                      aria-hidden
                      className="discount-pop absolute -right-2 -top-2.5 z-20 rounded-full bg-[var(--dv-accent)] px-2 py-0.5 text-[10px] font-bold leading-none text-[var(--dv-accent-ink)] shadow-[0_6px_16px_-4px_var(--dv-accent-glow)]"
                    >
                      −{YEARLY_DISCOUNT_PERCENT}%
                    </span>
                  </Link>
                </div>
              </div>
            ) : null}

            {/* Price snapshot — recessed Enigma IT telemetry panels */}
            <div
              data-hero
              className="mx-auto mt-9 grid max-w-lg gap-4 sm:grid-cols-2"
            >
              <div className="relative overflow-hidden rounded-[14px] border border-theme theme-card px-5 py-4 text-left shadow-theme transition-theme">
                <span aria-hidden className="ui-card-hairline" />
                <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-theme-muted">
                  Setup fee
                </div>
                <div className="mt-2 flex items-baseline gap-1 tabular-nums">
                  <span className="text-3xl font-bold leading-none tracking-tight text-[var(--dv-accent)]">
                    {formatEu(detail.oneTime)}
                  </span>
                  <span className="text-lg font-semibold text-theme-muted">€</span>
                </div>
                <div className="mt-1.5 text-[11px] text-theme-muted">
                  jednokratno · 40/30/30
                </div>
              </div>

              {detail.hasRetainer && detail.retainerMonthly ? (
                <div className="relative overflow-hidden rounded-[14px] border border-theme theme-card px-5 py-4 text-left shadow-theme transition-theme">
                  <span aria-hidden className="ui-card-hairline" />
                  <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-theme-muted">
                    Retainer
                  </div>
                  <div className="mt-2 flex items-baseline gap-1 tabular-nums">
                    <span className="text-3xl font-bold leading-none tracking-tight text-[var(--dv-accent)]">
                      {formatEu(detail.retainerMonthly)}
                    </span>
                    <span className="text-lg font-semibold text-theme-muted">€</span>
                  </div>
                  <div className="mt-1.5 text-[11px] text-theme-muted">
                    / mesec{detail.period === "yearly" ? " · efektivno" : ""}
                  </div>
                  {detail.billedMonths ? (
                    <div className="mt-1 text-[11px] font-medium text-theme-primary/80">
                      plaća se odjednom · {detail.billedMonths}{" "}
                      {meseci(detail.billedMonths)}
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className="relative flex items-center overflow-hidden rounded-[14px] border border-theme theme-card-muted px-5 py-4 text-left transition-theme">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.14em] text-theme-muted">
                      Retainer
                    </div>
                    <div className="mt-2 text-3xl font-bold leading-none tracking-tight text-theme-muted/60">
                      —
                    </div>
                    <div className="mt-1.5 text-[11px] text-theme-muted">
                      bez mesečne obaveze
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* CTAs */}
            <div
              data-hero
              className="mt-9 flex flex-wrap items-center justify-center gap-3"
            >
              <CtaButton href={contactHref} variant="primary" size="lg">
                Zakaži poziv
              </CtaButton>
              <a
                href={pdfHref}
                download
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-theme px-6 py-3 text-sm font-semibold text-theme-primary transition-colors hover:border-[var(--dv-accent-ring)] hover:text-[var(--dv-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Download aria-hidden className="h-4 w-4" />
                <span>Preuzmi PDF</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Šta je uključeno */}
      <section className="site-gutter theme-section border-t border-theme py-20 transition-theme">
        <div className="site-container">
          <header data-reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl leading-snug text-balance text-theme-primary md:text-3xl">
              Šta je uključeno
            </h2>
            <p className="mt-3 text-base leading-relaxed text-theme-muted">
              Sve što dobijaš u okviru paketa — jasno podeljeno po celinama, bez skrivenih stavki.
            </p>
          </header>

          <div className={cn("mt-12 grid gap-6", includedGridCols)}>
            {detail.included.map((group, idx) => (
              <RevealCard
                as="article"
                cursorGlow
                key={group.title}
                className="flex h-full flex-col p-6"
              >
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-theme-primary">
                    {group.title}
                  </h3>
                  <span
                    aria-hidden
                    className="font-mono text-xs font-semibold text-[var(--dv-accent)]"
                  >
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                </div>
                <ul className="mt-5 space-y-3 border-t border-theme/60 pt-4">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="flex gap-3 text-sm leading-relaxed text-theme-muted"
                    >
                      <Check
                        aria-hidden
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--dv-accent)]"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </RevealCard>
            ))}
          </div>
        </div>
      </section>

      {/* Kako izgleda saradnja — Enigma IT scrubbed spine */}
      <section className="site-gutter theme-section border-t border-theme py-20 transition-theme">
        <div className="site-container">
          <header data-reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl leading-snug text-balance text-theme-primary md:text-3xl">
              Kako izgleda saradnja
            </h2>
            <p className="mt-3 text-base leading-relaxed text-theme-muted">
              Jasan redosled faza — znaš tačno šta isporučujemo i kada.
            </p>
          </header>

          <ol className="relative mx-auto mt-14 max-w-2xl space-y-6">
            {/* Scrubbed vertical rail */}
            <div aria-hidden className="dv-spine">
              <div className="dv-spine-fill" />
            </div>

            {detail.phases.map((phase, idx) => (
              <li
                key={`${phase.name}-${phase.window}`}
                data-phase
                className="relative pl-10 sm:pl-12"
              >
                <span aria-hidden className="dv-phase-node" />
                <Card cursorGlow className="p-5 sm:p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2.5">
                      <span
                        aria-hidden
                        className="font-mono text-xs font-semibold text-[var(--dv-accent)]"
                      >
                        {String(idx + 1).padStart(2, "0")}
                      </span>
                      <h3 className="text-base font-bold text-theme-primary">
                        {phase.name}
                      </h3>
                    </div>
                    <span className="rounded-full border border-[var(--dv-accent-ring)] bg-[var(--dv-accent-soft)] px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--dv-accent)]">
                      {phase.window}
                    </span>
                  </div>
                  <p className="mt-3 text-sm leading-relaxed text-theme-muted">
                    {phase.body}
                  </p>
                </Card>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cena */}
      <section className="site-gutter theme-section border-t border-theme py-20 transition-theme">
        <div className="site-container">
          <div className="grid gap-10 md:grid-cols-[0.42fr_1fr]">
            <header data-reveal>
              <h2 className="text-2xl leading-snug text-balance text-theme-primary md:text-3xl">
                Cena paketa
              </h2>
              <p className="mt-3 text-base leading-relaxed text-theme-muted">
                Transparentan obračun — sve cene su bez PDV-a, u EUR.
              </p>
              <a
                href={pdfHref}
                download
                className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-theme px-5 py-2.5 text-sm font-semibold text-theme-primary transition-colors hover:border-[var(--dv-accent-ring)] hover:text-[var(--dv-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)]"
              >
                <Download aria-hidden className="h-4 w-4" />
                <span>Preuzmi PDF ponudu</span>
              </a>
            </header>

            <dl data-reveal className="space-y-3.5">
              {detail.pricingLines.map((line) => (
                <div
                  key={line.label}
                  className={cn(
                    "relative flex items-baseline justify-between gap-4 overflow-hidden rounded-[14px] border px-5 py-4 transition-theme",
                    line.highlight
                      ? "border-[var(--dv-accent-ring)] theme-card shadow-theme"
                      : "border-theme/60 theme-card-muted"
                  )}
                >
                  {line.highlight ? (
                    <span aria-hidden className="ui-card-hairline" />
                  ) : null}
                  <dt
                    className={cn(
                      "text-sm",
                      line.highlight
                        ? "font-semibold text-theme-primary"
                        : "text-theme-muted"
                    )}
                  >
                    {line.label}
                    {line.note ? (
                      <span className="mt-1 block text-[11px] font-normal text-theme-muted">
                        {line.note}
                      </span>
                    ) : null}
                  </dt>
                  <dd
                    className={cn(
                      "whitespace-nowrap font-bold tracking-tight tabular-nums",
                      line.highlight
                        ? "text-2xl text-[var(--dv-accent)]"
                        : "text-base text-theme-primary"
                    )}
                  >
                    {line.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {/* Za koga je */}
      <section className="site-gutter theme-section border-t border-theme py-20 transition-theme">
        <div className="site-container">
          <header data-reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-2xl leading-snug text-balance text-theme-primary md:text-3xl">
              Za koga je ovaj paket
            </h2>
          </header>
          <ul
            data-reveal
            className="mx-auto mt-10 grid max-w-4xl gap-5 sm:grid-cols-3"
          >
            {detail.idealFor.map((item, idx) => (
              <li key={item} className="h-full">
                <Card cursorGlow className="flex h-full flex-col gap-3.5 p-5">
                  <div className="flex items-center justify-between">
                    <span className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--dv-accent-soft)] text-[var(--dv-accent)]">
                      <Check aria-hidden className="h-4 w-4 stroke-[2.4]" />
                    </span>
                    <span
                      aria-hidden
                      className="font-mono text-xs font-semibold text-theme-muted/60"
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                  </div>
                  <p className="text-sm leading-relaxed text-theme-muted">
                    {item}
                  </p>
                </Card>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing CTA + Sibling package switcher */}
      <section className="site-gutter theme-section relative border-t border-theme py-24 transition-theme">
        <div className="section-heading-glow" aria-hidden />
        <div className="site-container relative z-10">
          <div data-reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl leading-tight text-balance text-theme-primary md:text-4xl">
              {detail.name} — sledeći korak?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-theme-muted md:text-lg">
              Zakaži kratki poziv ili preuzmi PDF ovog paketa. Bez pritiska —
              procenjujemo obim i prilagođavamo ponudu tvom kapacitetu.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <CtaButton href={contactHref} variant="primary" size="lg">
                Zakaži poziv
              </CtaButton>
              <a
                href={pdfHref}
                download
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-theme px-6 py-3 text-sm font-semibold text-theme-primary transition-colors hover:border-[var(--dv-accent-ring)] hover:text-[var(--dv-accent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)] focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Download aria-hidden className="h-4 w-4" />
                <span>Preuzmi PDF</span>
              </a>
            </div>

            {/* Quick switcher to compare sibling packages */}
            <div className="mt-12 border-t border-theme/70 pt-8">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-theme-muted">
                Pogledaj i ostale planove
              </p>
              <div className="mt-4 flex flex-wrap items-center justify-center gap-2.5">
                {TIERS.map((tier) => {
                  const targetSlug = detailSlug(
                    tier.id,
                    detail.period ?? "launch"
                  );
                  const isCurrentTier = tier.id === detail.tierId;
                  return (
                    <Link
                      key={tier.id}
                      href={`/dvision/paket/${targetSlug}`}
                      data-dv-accent={tier.accent}
                      aria-current={isCurrentTier ? "true" : undefined}
                      className={cn(
                        "inline-flex min-h-[40px] items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-semibold transition-colors",
                        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dv-accent)]",
                        isCurrentTier
                          ? "border-[var(--dv-accent-ring)] bg-[var(--dv-accent-soft)] text-[var(--dv-accent)]"
                          : "border-theme theme-card-muted text-theme-muted hover:border-[var(--dv-accent-ring)] hover:text-theme-primary"
                      )}
                    >
                      <span>{tier.name}</span>
                      <span className="tabular-nums opacity-75">
                        {formatEu(tier.oneTime)} €
                      </span>
                      {!isCurrentTier ? (
                        <ArrowRight aria-hidden className="h-3 w-3" />
                      ) : null}
                    </Link>
                  );
                })}
              </div>
              <div className="mt-5">
                <Link
                  href="/dvision"
                  className="inline-flex min-h-[36px] items-center gap-1.5 text-xs font-medium text-theme-muted transition-colors hover:text-theme-primary"
                >
                  <ArrowLeft aria-hidden className="h-3.5 w-3.5" />
                  <span>Uporedi sve planove u tabeli</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
