"use client";

import { useState } from "react";
import clsx from "clsx";
import { Plus } from "lucide-react";

import { Card } from "@/components/ui/card";
import type { ServiceFaqItem, ServiceSectionIntro } from "@/constants/services/types";
import ServiceSectionHeader from "./ServiceSectionHeader";

/**
 * The one stateful section. The collapse is `grid-template-rows: 0fr/1fr` -
 * no measured max-height, so no clipping on long answers and no magic number.
 *
 * `data-reveal="off"` on the accordion: collapsed copy must never be claimed
 * by the site-wide reveal (it would be hidden with no viewport entry to
 * reveal it), and an answer has to be readable the instant it expands.
 *
 * Uses Enigma IT's `Card` primitive with `cursorGlow`, numbered trace indices
 * (`01`, `02`...), rotating luminous icon badge, and the signature horizontal
 * light sweep (`.service-faq-item::before`) across dividers when an item opens.
 */
export default function ServiceFaq({
  intro,
  items,
}: {
  intro: ServiceSectionIntro;
  items: ServiceFaqItem[];
}) {
  const [active, setActive] = useState<number | null>(0);

  return (
    <section className="site-gutter theme-section relative py-20 transition-theme sm:py-24">
      <div aria-hidden className="section-heading-glow" />

      <div className="site-container relative space-y-14">
        <ServiceSectionHeader intro={intro} centered />

        <Card cursorGlow data-reveal="off" className="overflow-hidden">
          <div className="service-faq-list">
            {items.map((item, index) => {
              const open = active === index;
              const num = String(index + 1).padStart(2, "0");
              return (
                <div
                  key={item.question}
                  className={clsx(
                    "service-faq-item transition-colors duration-300",
                    open && "bg-[color-mix(in_srgb,var(--card-trace)_6%,transparent)]"
                  )}
                  data-open={open}
                >
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`service-faq-panel-${index}`}
                    onClick={() => setActive(open ? null : index)}
                    className="group flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-5 text-left transition-colors duration-300 hover:bg-[color-mix(in_srgb,var(--card-trace)_4%,transparent)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--card-trace)] sm:px-7 sm:py-5"
                  >
                    <span className="flex items-baseline gap-3.5 sm:gap-4">
                      <span
                        aria-hidden
                        className={clsx(
                          "font-mono text-xs font-semibold tabular-nums transition-colors duration-300",
                          open
                            ? "text-[var(--card-trace)]"
                            : "text-theme-muted/65 group-hover:text-[var(--card-trace)]"
                        )}
                      >
                        {num}
                      </span>
                      <span
                        className={clsx(
                          "text-sm font-semibold leading-snug transition-colors duration-300 sm:text-base",
                          open
                            ? "text-[var(--card-trace)]"
                            : "text-theme-primary group-hover:text-[var(--card-trace)]"
                        )}
                      >
                        {item.question}
                      </span>
                    </span>
                    <span
                      aria-hidden
                      className={clsx(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                        open
                          ? "rotate-45 border-[var(--card-trace)] bg-[color-mix(in_srgb,var(--card-trace)_14%,transparent)] text-[var(--card-trace)] shadow-[0_0_16px_var(--card-trace-glow)]"
                          : "border-theme bg-transparent text-theme-muted group-hover:border-[var(--card-trace)] group-hover:text-[var(--card-trace)]"
                      )}
                    >
                      <Plus className="h-4 w-4 stroke-[2]" />
                    </span>
                  </button>
                  <div
                    id={`service-faq-panel-${index}`}
                    role="region"
                    className="grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{ gridTemplateRows: open ? "1fr" : "0fr" }}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-3xl pb-5 pl-[3.15rem] pr-6 text-sm leading-relaxed text-theme-muted sm:pb-6 sm:pl-[4.15rem] sm:pr-12 sm:text-[0.9375rem]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>
      </div>
    </section>
  );
}
