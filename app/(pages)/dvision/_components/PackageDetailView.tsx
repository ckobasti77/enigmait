"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowLeft, Check, Download } from "lucide-react";
import Link from "next/link";

import AutoTypingConsole from "@/components/ui/auto-typing-console";
import CtaButton from "@/components/ui/cta-button";
import { cn } from "@/lib/utils";

import { type PackageDetail } from "./detail-data";
import { type AccentKey, formatEu, meseci } from "./pricing-data";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/**
 * Per-package accent treatment, mirroring PricingCard's ramp so a detail page
 * feels like the same family as the card it came from. Classes are written out
 * in full (never interpolated) so Tailwind can see them.
 */
const ACCENT: Record<
  AccentKey,
  {
    eyebrow: string;
    check: string;
    badgePill: string;
    price: string;
    phaseDot: string;
    phaseLine: string;
    ring: string;
    glow: string;
  }
> = {
  sky: {
    eyebrow: "text-sky-400",
    check: "text-sky-400",
    badgePill: "bg-sky-400 text-[#04121f] shadow-[0_10px_28px_-10px_rgba(56,189,248,0.85)]",
    price: "text-sky-400",
    phaseDot: "bg-sky-400",
    phaseLine: "via-sky-400/40",
    ring: "from-sky-400/40 via-sky-400/12 to-sky-400/0",
    glow: "bg-sky-400/10",
  },
  cyan: {
    eyebrow: "text-cyan-400",
    check: "text-cyan-400",
    badgePill: "bg-cyan-400 text-[#06121f] shadow-[0_10px_28px_-10px_rgba(34,211,238,0.8)]",
    price: "text-cyan-400",
    phaseDot: "bg-cyan-400",
    phaseLine: "via-cyan-400/40",
    ring: "from-cyan-400/50 via-cyan-400/16 to-cyan-400/0",
    glow: "bg-cyan-400/10",
  },
  violet: {
    eyebrow: "text-violet-400",
    check: "text-violet-400",
    badgePill: "bg-violet-400 text-[#15051f] shadow-[0_10px_28px_-10px_rgba(167,139,250,0.85)]",
    price: "text-violet-400",
    phaseDot: "bg-violet-400",
    phaseLine: "via-violet-400/40",
    ring: "from-violet-400/50 via-violet-400/16 to-violet-400/0",
    glow: "bg-violet-400/10",
  },
};

type PackageDetailViewProps = {
  detail: PackageDetail;
};

export default function PackageDetailView({ detail }: PackageDetailViewProps) {
  const rootRef = useRef<HTMLDivElement>(null);
  const a = ACCENT[detail.accent];
  const pdfHref = `/assets/downloads/${detail.pdfBase}.pdf`;

  useGSAP(
    () => {
      const reduce =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      if (reduce) return;

      gsap.from("[data-hero]", {
        opacity: 0,
        y: 24,
        duration: 0.7,
        ease: "power3.out",
        stagger: 0.08,
        delay: 0.1,
      });

      gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach((el) => {
        gsap.from(el, {
          opacity: 0,
          y: 28,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: { trigger: el, start: "top 88%", once: true },
        });
      });
    },
    { scope: rootRef }
  );

  return (
    // Own GSAP entrance system (hero stagger + section reveals) — `no-reveal`
    // opts the subtree out of the site-wide word-by-word text controller, same
    // contract the /dvision pricing page uses.
    <div ref={rootRef} className="no-reveal">
      {/* Hero */}
      <section className="site-gutter theme-section relative overflow-x-hidden pt-28 pb-14 transition-theme sm:pt-32 sm:pb-16">
        <div className="section-heading-glow" aria-hidden />
        <div className="site-container relative z-10">
          <div className="mx-auto max-w-3xl text-center">
            <div data-hero className="flex flex-wrap items-center justify-center gap-3">
              <span className={cn("text-xs uppercase tracking-[0.5em]", a.eyebrow)}>
                {detail.eyebrow}
              </span>
              {detail.badge ? (
                <span
                  className={cn(
                    "rounded-full px-3 py-1 text-[11px] font-bold uppercase tracking-[0.14em]",
                    a.badgePill
                  )}
                >
                  {detail.badge}
                </span>
              ) : null}
            </div>

            <AutoTypingConsole
              as="h1"
              text={detail.name}
              className="mt-5 text-center text-4xl md:text-5xl"
            />

            <p
              data-hero
              className="mx-auto mt-4 max-w-xl text-lg leading-snug text-theme-muted md:text-xl"
            >
              {detail.tagline}
            </p>

            <p
              data-hero
              className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-theme-muted md:text-lg"
            >
              {detail.summary}
            </p>

            {/* Price snapshot — the two numbers that matter, same weight as the cards. */}
            <div
              data-hero
              className="mx-auto mt-9 flex max-w-md items-stretch justify-center gap-4"
            >
              <div className="flex-1 rounded-2xl border border-theme theme-card-muted px-5 py-4 text-left transition-theme">
                <div className="text-[11px] font-semibold uppercase tracking-[0.13em] text-theme-muted">
                  Setup fee
                </div>
                <div className="mt-1 flex items-baseline gap-1">
                  <span
                    className={cn(
                      "text-3xl font-bold leading-none tracking-tight",
                      a.price
                    )}
                  >
                    {formatEu(detail.oneTime)}
                  </span>
                  <span className="text-lg font-semibold text-theme-muted">€</span>
                </div>
                <div className="mt-1 text-[11px] text-theme-muted">jednokratno</div>
              </div>

              {detail.hasRetainer && detail.retainerMonthly ? (
                <div className="flex-1 rounded-2xl border border-theme theme-card-muted px-5 py-4 text-left transition-theme">
                  <div className="text-[11px] font-semibold uppercase tracking-[0.13em] text-theme-muted">
                    Retainer
                  </div>
                  <div className="mt-1 flex items-baseline gap-1">
                    <span
                      className={cn(
                        "text-3xl font-bold leading-none tracking-tight",
                        a.price
                      )}
                    >
                      {formatEu(detail.retainerMonthly)}
                    </span>
                    <span className="text-lg font-semibold text-theme-muted">€</span>
                  </div>
                  <div className="mt-1 text-[11px] text-theme-muted">
                    / mesec{detail.period === "yearly" ? " · efektivno" : ""}
                  </div>
                  {detail.billedMonths ? (
                    <div className="mt-1 text-[11px] text-theme-muted">
                      plaća se odjednom · {detail.billedMonths}{" "}
                      {meseci(detail.billedMonths)}
                    </div>
                  ) : null}
                </div>
              ) : (
                <div className="flex flex-1 items-center rounded-2xl border border-theme theme-card-muted px-5 py-4 transition-theme">
                  <div>
                    <div className="text-[11px] font-semibold uppercase tracking-[0.13em] text-theme-muted">
                      Retainer
                    </div>
                    <div className="mt-1 text-3xl font-bold leading-none tracking-tight text-theme-muted">
                      —
                    </div>
                    <div className="mt-1 text-[11px] text-theme-muted">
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
              <CtaButton href="/contact" variant="primary" size="lg">
                Zakaži poziv
              </CtaButton>
              <a
                href={pdfHref}
                download
                className="inline-flex items-center gap-2 rounded-full border border-theme px-6 py-3 text-sm font-semibold text-theme-primary transition-theme hover:border-cyan-400/50 hover:text-cyan-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
              >
                <Download aria-hidden className="h-4 w-4" />
                Preuzmi PDF
              </a>
            </div>

            <div data-hero className="mt-5">
              <Link
                href="/dvision"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-theme-muted transition-colors hover:text-theme-primary"
              >
                <ArrowLeft aria-hidden className="h-3.5 w-3.5" />
                Nazad na cenovnik
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Šta je uključeno */}
      <section className="site-gutter theme-section border-t border-theme py-20 transition-theme">
        <div className="site-container">
          <header data-reveal className="mx-auto max-w-2xl text-center">
            <span className={cn("text-xs uppercase tracking-[0.5em]", a.eyebrow)}>
              Sadržaj paketa
            </span>
            <h2 className="mt-4 text-2xl leading-snug text-theme-primary md:text-3xl">
              Šta je uključeno
            </h2>
            <p className="mt-3 text-base leading-relaxed text-theme-muted">
              Sve što dobijaš u okviru paketa — jasno, bez skrivenih stavki.
            </p>
          </header>

          <div
            className={cn(
              "mt-12 grid gap-6",
              detail.included.length >= 3 ? "md:grid-cols-3" : "md:grid-cols-2"
            )}
          >
            {detail.included.map((group) => (
              <div
                data-reveal
                key={group.title}
                className="relative rounded-2xl border border-theme theme-card p-6 transition-theme"
              >
                <div
                  aria-hidden
                  className={cn(
                    "absolute -inset-px rounded-[17px] bg-gradient-to-b opacity-60",
                    a.ring
                  )}
                />
                <div className="relative">
                  <h3 className="text-sm font-bold uppercase tracking-[0.12em] text-theme-primary">
                    {group.title}
                  </h3>
                  <ul className="mt-4 space-y-3">
                    {group.items.map((item) => (
                      <li
                        key={item}
                        className="flex gap-3 text-sm leading-relaxed text-theme-muted"
                      >
                        <Check
                          aria-hidden
                          className={cn("mt-0.5 h-4 w-4 shrink-0", a.check)}
                        />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Kako izgleda saradnja */}
      <section className="site-gutter theme-section border-t border-theme py-20 transition-theme">
        <div className="site-container">
          <header data-reveal className="mx-auto max-w-2xl text-center">
            <span className={cn("text-xs uppercase tracking-[0.5em]", a.eyebrow)}>
              Tok saradnje
            </span>
            <h2 className="mt-4 text-2xl leading-snug text-theme-primary md:text-3xl">
              Kako izgleda saradnja
            </h2>
            <p className="mt-3 text-base leading-relaxed text-theme-muted">
              Korak po korak — od prvog dana do growth faze.
            </p>
          </header>

          <ol data-reveal className="relative mx-auto mt-12 max-w-2xl space-y-8">
            {/* connecting line */}
            <span
              aria-hidden
              className={cn(
                "absolute left-[7px] top-2 bottom-2 w-px bg-gradient-to-b",
                a.phaseLine,
                "to-transparent"
              )}
            />
            {detail.phases.map((phase) => (
              <li key={`${phase.name}-${phase.window}`} className="relative pl-9">
                <span
                  aria-hidden
                  className={cn(
                    "absolute left-0 top-1.5 h-3.5 w-3.5 rounded-full ring-4 ring-background",
                    a.phaseDot
                  )}
                />
                <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                  <h3 className="text-base font-bold text-theme-primary">{phase.name}</h3>
                  <span
                    className={cn(
                      "text-[11px] font-semibold uppercase tracking-[0.12em]",
                      a.eyebrow
                    )}
                  >
                    {phase.window}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-theme-muted">{phase.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Cena */}
      <section className="site-gutter theme-section border-t border-theme py-20 transition-theme">
        <div className="site-container">
          <div className="grid gap-10 md:grid-cols-[0.45fr_1fr]">
            <header data-reveal>
              <span className={cn("text-xs uppercase tracking-[0.5em]", a.eyebrow)}>
                Investicija
              </span>
              <h2 className="mt-4 text-2xl leading-snug text-theme-primary md:text-3xl">
                Cena paketa
              </h2>
              <p className="mt-3 text-base leading-relaxed text-theme-muted">
                Transparentan pregled — bez PDV-a, valute u EUR.
              </p>
              <a
                href={pdfHref}
                download
                className="mt-6 inline-flex items-center gap-2 rounded-full border border-theme px-5 py-2.5 text-sm font-semibold text-theme-primary transition-theme hover:border-cyan-400/50 hover:text-cyan-400"
              >
                <Download aria-hidden className="h-4 w-4" />
                Preuzmi PDF
              </a>
            </header>

            <dl data-reveal className="space-y-4">
              {detail.pricingLines.map((line) => (
                <div
                  key={line.label}
                  className={cn(
                    "flex items-baseline justify-between gap-4 rounded-2xl border px-5 py-4 transition-theme",
                    line.highlight
                      ? "border-theme theme-card"
                      : "border-transparent"
                  )}
                >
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
                      "whitespace-nowrap font-bold tracking-tight",
                      line.highlight
                        ? cn("text-2xl", a.price)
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
            <span className={cn("text-xs uppercase tracking-[0.5em]", a.eyebrow)}>
              Nameštenje
            </span>
            <h2 className="mt-4 text-2xl leading-snug text-theme-primary md:text-3xl">
              Za koga je ovaj paket
            </h2>
          </header>
          <ul
            data-reveal
            className="mx-auto mt-10 grid max-w-3xl gap-4 sm:grid-cols-3"
          >
            {detail.idealFor.map((item) => (
              <li
                key={item}
                className="rounded-2xl border border-theme theme-card-muted p-5 text-sm leading-relaxed text-theme-muted transition-theme"
              >
                <Check
                  aria-hidden
                  className={cn("mb-3 h-5 w-5", a.check)}
                />
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="site-gutter theme-section relative overflow-x-hidden border-t border-theme py-24 transition-theme">
        <div className="section-heading-glow" aria-hidden />
        <div className="site-container relative z-10">
          <div data-reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl leading-tight text-theme-primary md:text-4xl">
              {detail.name} — sledeći korak?
            </h2>
            <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-theme-muted md:text-lg">
              Zakaži kratki poziv ili preuzmi PDF ovog paketa. Bez pritiska —
              procenjujemo obim i prilagođavamo ponudu tvom kapacitetu.
            </p>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <CtaButton href="/contact" variant="primary" size="lg">
                Zakaži poziv
              </CtaButton>
              <a
                href={pdfHref}
                download
                className="inline-flex items-center gap-2 rounded-full border border-theme px-6 py-3 text-sm font-semibold text-theme-primary transition-theme hover:border-cyan-400/50 hover:text-cyan-400"
              >
                <Download aria-hidden className="h-4 w-4" />
                Preuzmi PDF
              </a>
            </div>
            <div className="mt-5">
              <Link
                href="/dvision"
                className="inline-flex items-center gap-1.5 text-xs font-medium text-theme-muted transition-colors hover:text-theme-primary"
              >
                <ArrowLeft aria-hidden className="h-3.5 w-3.5" />
                Uporedi sve planove
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}