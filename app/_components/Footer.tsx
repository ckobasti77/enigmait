"use client";

import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import CtaButton from "@/components/ui/cta-button";
import CookieSettingsLink from "./CookieSettingsLink";
import { useSmoothHomeNav } from "./SmoothScrollProvider";
import { navLinks } from "@/constants/navLinks";
import { socialLinks } from "@/constants/socialLinks";

const servicesParent = navLinks.find((link) => link.dropdownLinks);
const services = servicesParent?.dropdownLinks ?? [];
const primaryLinks = navLinks.filter((link) => !link.dropdownLinks && !link.cta);

/** Two side-by-side lists of three, so reading and tab order stay 1-2-3 | 4-5-6. */
const serviceColumns = [services.slice(0, 3), services.slice(3)];

const CHIP =
  "icon-orb group relative flex h-10 w-10 items-center justify-center rounded-full focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--card-trace)]";

const TOOLTIP =
  // Anchored to the chip's right edge: the cluster sits on the right end of the
  // CTA row, and a centred or left-anchored tooltip runs off the viewport there.
  "pointer-events-none absolute bottom-[calc(100%+0.5rem)] right-0 whitespace-nowrap rounded-full border border-theme bg-card px-2.5 py-1 text-[11px] font-medium text-theme-primary opacity-0 shadow-theme transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100";

export default function Footer() {
  const handleHomeClick = useSmoothHomeNav();

  return (
    <footer className="site-gutter relative overflow-x-clip border-t border-theme bg-[color-mix(in_srgb,var(--card)_72%,transparent)] py-10 backdrop-blur-md transition-theme md:py-12">
      {/* Top luminous Enigma IT hairline */}
      <span
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 h-px opacity-75"
        style={{
          background:
            "linear-gradient(90deg, transparent 5%, var(--card-trace) 50%, transparent 95%)",
        }}
      />

      {/* Subtle ambient glow behind the brand column */}
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/4 z-0 h-56 w-[min(36rem,85vw)] -translate-x-1/2 rounded-full opacity-45 blur-[110px]"
        style={{
          background:
            "radial-gradient(circle at center, var(--glow-accent-1) 0%, var(--glow-accent-2) 50%, transparent 80%)",
        }}
      />

      <div className="site-container relative z-10 flex flex-col gap-8">
        <div className="grid gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.55fr)_minmax(0,0.85fr)] lg:gap-12">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2.5">
              <span
                aria-hidden
                className="h-2 w-2 rounded-full bg-[var(--card-trace)] shadow-[0_0_10px_var(--card-trace-glow)]"
              />
              <span className="text-[10px] font-semibold uppercase tracking-[0.5em] text-[var(--card-trace)]">
                Enigma IT
              </span>
            </div>
            <h2 className="max-w-sm text-xl leading-snug text-theme-primary md:text-2xl">
              Iskustva koja definišu brend.
            </h2>

            {/* CTA i social/kontakt čipovi dele jedan red. */}
            <div
              className="flex flex-wrap items-center gap-x-4 gap-y-4 pt-2"
              data-reveal="off"
            >
              <CtaButton href="/contact" size="default">
                Pokreni projekat
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </CtaButton>
              <div className="ml-auto flex items-center gap-2">
                {socialLinks.map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      {...(item.external
                        ? { target: "_blank", rel: "noreferrer" }
                        : {})}
                      className={CHIP}
                      aria-label={item.ariaLabel ?? item.label}
                    >
                      <Icon className="h-4 w-4" strokeWidth={1.7} aria-hidden />
                      <span className={TOOLTIP}>
                        {item.tooltip ?? item.label}
                      </span>
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          <div className="space-y-3.5">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[var(--card-trace)]">
              Kompanija
            </h3>
            <ul className="space-y-2.5 text-[13px] text-theme-muted">
              {primaryLinks.map((link) => {
                const isHome = link.to === "/";
                return (
                  <li key={link.id}>
                    <Link
                      href={link.to}
                      scroll={isHome ? false : undefined}
                      onClick={isHome ? (e) => handleHomeClick?.(e) : undefined}
                      className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[var(--card-trace)]"
                    >
                      {link.text}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>

          <div className="space-y-3.5">
            <h3 className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[var(--card-trace)]">
              Usluge
            </h3>
            <div className="grid grid-cols-2 gap-x-6">
              {serviceColumns.map((group, index) => (
                <ul
                  key={index}
                  className="space-y-2.5 text-[13px] text-theme-muted"
                >
                  {group.map((service) => (
                    <li key={service.id}>
                      <Link
                        href={`${servicesParent?.to ?? "/services"}/${service.to}`}
                        className="inline-flex items-center gap-1.5 transition-colors duration-200 hover:text-[var(--card-trace)]"
                      >
                        {service.headline}
                      </Link>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>

        <div className="flex flex-col gap-3 border-t border-theme pt-5 text-[12px] text-theme-muted md:flex-row md:items-center md:justify-between">
          {/* One template literal = one text node for i18n dynamic match. */}
          <p>{`© ${new Date().getFullYear()} Enigma IT. Sva prava zadržana.`}</p>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2">
            <Link
              href="/privacy"
              className="transition-colors duration-200 hover:text-[var(--card-trace)]"
            >
              Politika privatnosti
            </Link>
            <Link
              href="/terms"
              className="transition-colors duration-200 hover:text-[var(--card-trace)]"
            >
              Uslovi korišćenja
            </Link>
            <Link
              href="/brand"
              className="transition-colors duration-200 hover:text-[var(--card-trace)]"
            >
              Smernice brenda
            </Link>
            <Link
              href="/politika-kolacica"
              className="transition-colors duration-200 hover:text-[var(--card-trace)]"
            >
              Politika kolačića
            </Link>
            <CookieSettingsLink />
          </div>
        </div>
      </div>
    </footer>
  );
}
