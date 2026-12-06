"use client";

import { useRef, useState } from "react";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

import { cn } from "@/lib/utils";

import { formatEu } from "./pricing-data";

gsap.registerPlugin(useGSAP);

type AnimatedPriceProps = {
  /** The number to show. Animates here whenever it changes. */
  value: number;
  /**
   * The widest value this price will ever show. Rendered as an invisible ghost
   * in the same grid cell so the layout never shifts when the count changes
   * digit width (5.470 -> 11.000). Without it the euro sign would jitter.
   */
  reserve?: number;
  className?: string;
};

/**
 * A price that counts up/down when the billing period changes.
 *
 * The visible digits are owned by GSAP after mount; React renders the initial
 * value once (so SSR and no-JS both show a real number) and never rewrites the
 * node, because the rendered string is a stable ref. `overwrite` makes a rapid
 * double-toggle cancel the in-flight tween instead of stacking - the semantic
 * state lives in React, the travel is cosmetic.
 */
export default function AnimatedPrice({ value, reserve, className }: AnimatedPriceProps) {
  const numRef = useRef<HTMLSpanElement>(null);
  const proxy = useRef({ n: value });
  const first = useRef(true);
  // Stable initial text: React renders it once and never rewrites the node, so
  // GSAP owns the digits after mount. useState (not a ref) because it is read
  // during render.
  const [initialText] = useState(() => formatEu(value));

  useGSAP(
    () => {
      if (first.current) {
        first.current = false;
        proxy.current.n = value;
        return;
      }

      const reduce =
        typeof window !== "undefined" &&
        window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      if (reduce) {
        proxy.current.n = value;
        if (numRef.current) numRef.current.textContent = formatEu(value);
        return;
      }

      gsap.to(proxy.current, {
        n: value,
        duration: 0.55,
        ease: "power2.out",
        overwrite: true,
        onUpdate: () => {
          if (numRef.current) numRef.current.textContent = formatEu(proxy.current.n);
        },
      });
    },
    { dependencies: [value] }
  );

  return (
    <span className={cn("inline-grid tabular-nums", className)}>
      {reserve !== undefined ? (
        <span aria-hidden className="invisible col-start-1 row-start-1">
          {formatEu(reserve)}
        </span>
      ) : null}
      <span ref={numRef} className="col-start-1 row-start-1">
        {initialText}
      </span>
    </span>
  );
}
