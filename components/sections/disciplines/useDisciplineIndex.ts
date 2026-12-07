"use client";

import { useCallback, useEffect, useRef, useState } from "react";

import { useSmoothScroll } from "@/app/_components/SmoothScrollProvider";
import {
  CAPTURE_QUERY,
  SWIPE_DOMINANCE,
  SWIPE_THRESHOLD_PX,
  WHEEL_BUFFER_RESET_MS,
  WHEEL_LINE_HEIGHT,
  WHEEL_STEP_COOLDOWN_MS,
  WHEEL_STEP_THRESHOLD,
} from "./disciplinesTiming";

/**
 * `deltaMode` first, everything else after. Firefox sends lines, Safari and
 * Chrome send pixels, and a page-mode wheel (rare, but real) sends screens. A
 * threshold compared against the raw number is a different gesture in each.
 */
function normaliseDelta(event: WheelEvent) {
  if (event.deltaMode === 1) return event.deltaY * WHEEL_LINE_HEIGHT;
  if (event.deltaMode === 2) return event.deltaY * window.innerHeight;
  return event.deltaY;
}

/** Which way the strip travels. Forward means the current slide leaves to the left. */
export type SlideDirection = 1 | -1;

type Slide = { index: number; direction: SlideDirection };

type DisciplineIndexOptions = {
  count: number;
};

/**
 * The section's only input engine.
 *
 * The wheel listener lives strictly on the 3D column so it only captures while
 * the cursor hovers the 3D model. At the boundaries:
 * - Scrolling UP on the first model (index 0) releases the wheel immediately so
 *   the page scrolls upward with zero trap.
 * - Scrolling DOWN on the last model (index count - 1) never traps the user in
 *   an infinite loop: it releases the wheel, smoothly scrolls down to the footer
 *   via Lenis, and resets the slider cleanly back to the first model (index 0).
 *
 * Dots, arrows, keyboard, and touch swipe still wrap freely because none of
 * them compete with vertical page scrolling.
 */
export function useDisciplineIndex({ count }: DisciplineIndexOptions) {
  const smoothScrollRef = useSmoothScroll();
  const [slide, setSlide] = useState<Slide>({ index: 0, direction: 1 });
  const indexRef = useRef(0);
  const columnRef = useRef<HTMLDivElement | null>(null);

  /** The stage is on screen (drives the hint timer). */
  const [stageVisible, setStageVisible] = useState(false);

  /** True once the visitor has driven the slider at least once. */
  const [interacted, setInteracted] = useState(false);
  const interactedRef = useRef(false);

  const markInteracted = useCallback(() => {
    if (interactedRef.current) return;
    interactedRef.current = true;
    setInteracted(true);
  }, []);

  const goTo = useCallback(
    (target: number, direction?: SlideDirection) => {
      markInteracted();

      const next = ((target % count) + count) % count;
      if (next === indexRef.current) return;

      const forward = ((next - indexRef.current) % count + count) % count;

      indexRef.current = next;
      setSlide({
        index: next,
        direction: direction ?? (forward * 2 <= count ? 1 : -1),
      });
    },
    [count, markInteracted]
  );

  const step = useCallback(
    (direction: SlideDirection) => goTo(indexRef.current + direction, direction),
    [goTo]
  );

  useEffect(() => {
    const column = columnRef.current;
    if (!column) return;

    const capture = window.matchMedia(CAPTURE_QUERY);

    let buffer = 0;
    let lastEventAt = 0;
    let lastStepAt = 0;
    let exitingToFooter = false;
    let exitResetTimer = 0;

    const scrollToFooterAndReset = () => {
      if (exitingToFooter) return;
      exitingToFooter = true;
      buffer = 0;

      const footer = document.querySelector<HTMLElement>("footer");
      const lenis = smoothScrollRef?.current;

      if (footer) {
        if (lenis) {
          lenis.scrollTo(footer, { duration: 1.05 });
        } else {
          footer.scrollIntoView({ behavior: "smooth", block: "end" });
        }
      }

      // Reset cleanly to the first discipline so the section starts on #1
      // rather than looping infinitely.
      if (exitResetTimer) window.clearTimeout(exitResetTimer);
      exitResetTimer = window.setTimeout(() => {
        indexRef.current = 0;
        setSlide({ index: 0, direction: 1 });
        exitingToFooter = false;
        exitResetTimer = 0;
      }, 450);
    };

    const onWheel = (event: WheelEvent) => {
      // Touch and narrow viewports never capture vertical wheel.
      if (!capture.matches) return;

      const delta = normaliseDelta(event);
      if (delta === 0) return;

      markInteracted();

      // If we are already gliding down to the footer, never block the wheel.
      if (exitingToFooter) {
        buffer = 0;
        return;
      }

      const now = performance.now();
      if (now - lastEventAt > WHEEL_BUFFER_RESET_MS) {
        buffer = 0;
      }
      lastEventAt = now;

      const atFirst = indexRef.current === 0;
      const atLast = indexRef.current === count - 1;

      // Top boundary: scrolling UP on the first model releases straight to page.
      if (atFirst && delta < 0) {
        buffer = 0;
        return;
      }

      // Bottom boundary: scrolling DOWN on the last model releases to the footer
      // and resets back to the first model instead of trapping in a loop.
      if (atLast && delta > 0) {
        // Ignore the inertia tail from the step that just landed on the last model.
        if (now - lastStepAt < WHEEL_STEP_COOLDOWN_MS) {
          event.preventDefault();
          event.stopPropagation();
          buffer = 0;
          return;
        }
        scrollToFooterAndReset();
        return;
      }

      // Interior step: consume wheel so Lenis does not simultaneously scroll page.
      event.preventDefault();
      event.stopPropagation();

      if (now - lastStepAt < WHEEL_STEP_COOLDOWN_MS) {
        buffer = 0;
        return;
      }

      buffer += delta;
      if (Math.abs(buffer) <= WHEEL_STEP_THRESHOLD) return;

      const stepDirection: SlideDirection = buffer > 0 ? 1 : -1;
      buffer = 0;
      lastStepAt = now;

      const nextIndex = indexRef.current + stepDirection;
      if (nextIndex < 0) return;
      if (nextIndex >= count) {
        scrollToFooterAndReset();
        return;
      }

      goTo(nextIndex, stepDirection);
    };

    const onKeyDown = (event: KeyboardEvent) => {
      switch (event.key) {
        case "ArrowDown":
        case "ArrowRight":
          event.preventDefault();
          step(1);
          return;
        case "ArrowUp":
        case "ArrowLeft":
          event.preventDefault();
          step(-1);
          return;
        case "Home":
          if (indexRef.current === 0) return;
          event.preventDefault();
          goTo(0);
          return;
        case "End":
          if (indexRef.current === count - 1) return;
          event.preventDefault();
          goTo(count - 1);
          return;
        default:
      }
    };

    let swipeX = 0;
    let swipeY = 0;
    let swiping = false;

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType !== "touch") return;
      swiping = true;
      swipeX = event.clientX;
      swipeY = event.clientY;
      markInteracted();
    };

    const onPointerUp = (event: PointerEvent) => {
      if (!swiping) return;
      swiping = false;

      const dx = event.clientX - swipeX;
      const dy = event.clientY - swipeY;
      if (Math.abs(dx) < SWIPE_THRESHOLD_PX) return;
      if (Math.abs(dx) <= Math.abs(dy) * SWIPE_DOMINANCE) return;

      step(dx < 0 ? 1 : -1);
    };

    const onPointerCancel = () => {
      swiping = false;
    };

    column.addEventListener("wheel", onWheel, { passive: false });
    column.addEventListener("keydown", onKeyDown);
    column.addEventListener("pointerdown", onPointerDown);
    column.addEventListener("pointerup", onPointerUp);
    column.addEventListener("pointercancel", onPointerCancel);

    const observer = new IntersectionObserver(
      ([entry]) => {
        setStageVisible(entry.isIntersecting);
      },
      { threshold: 0.35 }
    );
    observer.observe(column);

    return () => {
      if (exitResetTimer) window.clearTimeout(exitResetTimer);
      column.removeEventListener("wheel", onWheel);
      column.removeEventListener("keydown", onKeyDown);
      column.removeEventListener("pointerdown", onPointerDown);
      column.removeEventListener("pointerup", onPointerUp);
      column.removeEventListener("pointercancel", onPointerCancel);
      observer.disconnect();
    };
  }, [count, goTo, markInteracted, smoothScrollRef, step]);

  return {
    index: slide.index,
    direction: slide.direction,
    columnRef,
    goTo,
    step,
    stageVisible,
    interacted,
  };
}
