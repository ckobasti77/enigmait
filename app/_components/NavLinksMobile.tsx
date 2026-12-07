"use client";

import React, { useCallback, useEffect, useRef } from "react";
import Link from "next/link";
import { navLinks } from "@/constants/navLinks";
import { useSmoothHomeNav, useSmoothScroll } from "./SmoothScrollProvider";
import CtaButton from "@/components/ui/cta-button";
import { LucideIcon, ArrowUpRight, ChevronDown } from "lucide-react";
import clsx from "clsx";

export type DropdownLink = {
  id: number;
  to: string;
  headline: string;
  subheadline: string;
  icon: LucideIcon;
};

export type NavLink = {
  id: number;
  to: string;
  text: string;
  cta?: boolean;
  dropdownLinks?: DropdownLink[];
};

type NavLinksMobileProps = {
  toggleNav: () => void;
  navOpen: boolean;
  currentDropdown: number;
  setCurrentDropdown: React.Dispatch<React.SetStateAction<number>>;
};

const normalize = (s: string) => s.replace(/^\/+|\/+$/g, "");
const joinPath = (...parts: string[]) =>
  "/" + parts.filter(Boolean).map(normalize).join("/");
const absPath = (s: string) => (s.startsWith("/") ? s : `/${s}`);

const NavLinksMobile = ({
  toggleNav,
  navOpen,
  currentDropdown,
  setCurrentDropdown,
}: NavLinksMobileProps) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const hasOpenedRef = useRef(false);
  const smoothScrollRef = useSmoothScroll();
  const handleHomeClick = useSmoothHomeNav();

  const mainLinks = navLinks.filter((l) => !l.cta);
  const ctaLink = navLinks.find((l) => l.cta);

  const lockScroll = useCallback(() => {
    smoothScrollRef?.current?.stop();
    document.documentElement.style.overflow = "hidden";
    document.body.style.overflow = "hidden";
  }, [smoothScrollRef]);

  const unlockScroll = useCallback(() => {
    smoothScrollRef?.current?.start();
    document.documentElement.style.overflow = "";
    document.body.style.overflow = "";
  }, [smoothScrollRef]);

  // Ensure scroll is always unlocked if component unmounts while open
  useEffect(() => {
    return () => {
      unlockScroll();
    };
  }, [unlockScroll]);

  useEffect(() => {
    if (navOpen) {
      hasOpenedRef.current = true;
      lockScroll();
      innerRef.current?.focus({ preventScroll: true });
    } else if (hasOpenedRef.current) {
      unlockScroll();
      document.querySelector<HTMLElement>("[data-nav-burger]")?.focus();
    }
  }, [lockScroll, navOpen, unlockScroll]);

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (!navOpen) return;

      if (e.key === "Escape") {
        toggleNav();
        return;
      }
      if (e.key !== "Tab") return;

      const overlay = overlayRef.current;
      if (!overlay) return;

      const burger = document.querySelector<HTMLElement>("[data-nav-burger]");
      const inOverlay = Array.from(
        overlay.querySelectorAll<HTMLElement>("a[href], button:not([disabled])")
      ).filter(
        (el) =>
          el.offsetParent !== null &&
          getComputedStyle(el).visibility !== "hidden"
      );
      const focusables = [burger, ...inOverlay].filter(
        (el): el is HTMLElement => el !== null
      );
      if (!focusables.length) return;

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active = document.activeElement as HTMLElement | null;

      if (!active || !focusables.includes(active)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      } else if (e.shiftKey && active === first) {
        e.preventDefault();
        last.focus();
      }
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [navOpen, toggleNav]);

  return (
    <div
      ref={overlayRef}
      className={clsx(
        "fixed inset-0 z-[45] flex h-[100dvh] w-full flex-col overflow-hidden will-change-[translate,opacity] motion-reduce:transition-none! lg:hidden!",
        navOpen
          ? "visible pointer-events-auto translate-y-0 opacity-100"
          : "invisible pointer-events-none -translate-y-full opacity-0"
      )}
      style={{
        transition: navOpen
          ? "translate 0.44s cubic-bezier(0.22, 1, 0.36, 1), opacity 0.32s ease-out, visibility 0s linear 0s"
          : "translate 0.36s cubic-bezier(0.4, 0, 0.2, 1), opacity 0.28s ease-in, visibility 0s linear 0.36s",
      }}
      role="dialog"
      aria-modal="true"
      aria-hidden={!navOpen}
      aria-label="Meni navigacije"
      data-reveal="off"
    >
      {/* Base background */}
      <div className="absolute inset-0 bg-[#07090d]" />

      {/* Gradient accent — top-right */}
      <div
        className={clsx(
          "pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-gradient-to-bl from-blue-600/20 via-pink-500/10 to-transparent blur-3xl transition-[scale,opacity] duration-500 ease-out motion-reduce:transition-none",
          navOpen ? "scale-100 opacity-100" : "scale-75 opacity-0"
        )}
      />

      {/* Gradient accent — bottom-left */}
      <div className="pointer-events-none absolute -bottom-32 -left-32 h-[360px] w-[360px] rounded-full bg-gradient-to-tr from-cyan-500/10 to-transparent blur-3xl" />

      {/* Subtle grid lines */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.018]"
        style={{
          backgroundImage: `
            linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
        }}
      />

      {/* Main content */}
      <div
        ref={innerRef}
        tabIndex={-1}
        data-lenis-prevent
        className="overscroll-contain relative z-10 flex h-full flex-col overflow-y-auto px-[max(1.75rem,env(safe-area-inset-left),env(safe-area-inset-right))] pb-[max(2rem,env(safe-area-inset-bottom))] pt-[calc(var(--nav-bar-height)+1rem+env(safe-area-inset-top))] outline-none sm:px-[max(2.5rem,env(safe-area-inset-left),env(safe-area-inset-right))]"
      >
        <nav
          className="my-auto flex w-full flex-col py-4"
          aria-label="Mobilna navigacija"
        >
          {mainLinks.map((link, i) => {
            const hasDropdown = !!link.dropdownLinks?.length;
            const isOpen = currentDropdown === link.id;

            return (
              <div
                key={link.id}
                className={clsx(
                  "transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                  navOpen
                    ? "translate-y-0 opacity-100"
                    : "-translate-y-3 opacity-0"
                )}
                style={{
                  transitionDelay: navOpen ? `${90 + i * 50}ms` : "0ms",
                }}
              >
                <div
                  className={clsx(
                    "flex items-center border-b transition-colors duration-300",
                    isOpen ? "border-white/10" : "border-white/[0.06]"
                  )}
                >
                  {hasDropdown ? (
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`mobile-nav-panel-${link.id}`}
                      onClick={() =>
                        setCurrentDropdown((prev) =>
                          prev === link.id ? 0 : link.id
                        )
                      }
                      className="group flex flex-1 cursor-pointer items-center py-5"
                    >
                      <span
                        className={clsx(
                          "text-[2rem] font-medium leading-none tracking-wide transition-colors duration-300",
                          isOpen
                            ? "text-cyan-300"
                            : "text-white/75 group-hover:text-white"
                        )}
                      >
                        {link.text}
                      </span>
                      <ChevronDown
                        className={clsx(
                          "ml-auto h-5 w-5 shrink-0 transition-transform duration-300",
                          isOpen
                            ? "rotate-180 text-cyan-300"
                            : "text-white/25 group-hover:text-white/50"
                        )}
                      />
                    </button>
                  ) : (
                    <Link
                      href={absPath(link.to)}
                      scroll={absPath(link.to) === "/" ? false : undefined}
                      onClick={(event) => {
                        const close = () => {
                          setCurrentDropdown(0);
                          toggleNav();
                        };
                        if (absPath(link.to) === "/") {
                          handleHomeClick?.(event, close);
                        } else {
                          close();
                        }
                      }}
                      className="group flex flex-1 items-center py-5"
                    >
                      <span className="text-[2rem] font-medium leading-none tracking-wide text-white/75 transition-colors duration-300 group-hover:text-white">
                        {link.text}
                      </span>
                      <ArrowUpRight className="-translate-x-2 ml-auto h-5 w-5 shrink-0 text-white/0 transition-all duration-300 group-hover:translate-x-0 group-hover:text-white/50" />
                    </Link>
                  )}
                </div>

                {hasDropdown && (
                  <div
                    id={`mobile-nav-panel-${link.id}`}
                    className="grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      gridTemplateRows: isOpen ? "1fr" : "0fr",
                      opacity: isOpen ? 1 : 0,
                    }}
                  >
                    <div
                      className={clsx(
                        "overflow-hidden",
                        !isOpen && "invisible"
                      )}
                    >
                      <div className="grid grid-cols-2 gap-2 py-4">
                        {link.dropdownLinks!.map((sub) => {
                          const Icon = sub.icon;
                          const href = joinPath(link.to, sub.to);
                          return (
                            <Link
                              key={sub.id}
                              href={href}
                              onClick={() => {
                                setCurrentDropdown(0);
                                toggleNav();
                              }}
                              className="group flex items-center gap-3 rounded-xl border border-white/[0.07] bg-white/[0.03] p-3 transition-colors duration-200 hover:border-cyan-400/25 hover:bg-white/[0.06]"
                            >
                              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white/[0.05] transition-colors duration-200 group-hover:bg-cyan-400/10">
                                <Icon className="h-4 w-4 text-white/45 transition-colors duration-200 group-hover:text-cyan-300" />
                              </div>
                              <div className="min-w-0">
                                <p className="truncate text-sm font-medium text-white/70 transition-colors group-hover:text-white">
                                  {sub.headline}
                                </p>
                                <p className="mt-0.5 truncate text-[11px] leading-tight text-white/30">
                                  {sub.subheadline}
                                </p>
                              </div>
                            </Link>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </nav>

        {/* Footer strip */}
        <div
          className={clsx(
            "mt-8 flex items-end justify-between gap-4 border-t border-white/[0.07] pt-6 transition-[translate,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            navOpen ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
          )}
          style={{
            transitionDelay: navOpen ? "220ms" : "0ms",
          }}
        >
          <div>
            <p className="mb-3 text-[10px] uppercase tracking-[0.22em] text-white/30">
              Pokreni projekat
            </p>
            {ctaLink && (
              <CtaButton
                href={absPath(ctaLink.to)}
                onClick={toggleNav}
                size="sm"
                className="liquid-glass--on-dark trace-cta--on-dark"
              >
                {ctaLink.text}
                <ArrowUpRight className="h-4 w-4" />
              </CtaButton>
            )}
          </div>

          <p className="text-right text-[11px] leading-relaxed text-white/20">
            © {new Date().getFullYear()}
            <br />
            Enigma IT
          </p>
        </div>
      </div>
    </div>
  );
};

export default NavLinksMobile;
