"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  type MouseEvent as ReactMouseEvent,
  type ReactNode,
  type RefObject,
} from "react";
import { usePathname, useRouter } from "next/navigation";
import gsap from "gsap";
import Lenis from "lenis";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

type SmoothScrollProviderProps = {
  children: ReactNode;
};

type SmoothScrollRef = RefObject<Lenis | null>;

type HomeNavHandler = (
  event: ReactMouseEvent<HTMLAnchorElement>,
  afterAction?: () => void
) => void;

const SmoothScrollContext = createContext<SmoothScrollRef | null>(null);
const HomeNavContext = createContext<HomeNavHandler | null>(null);

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

/**
 * Click handler for Logo / "Početna" links:
 * - Already on `/`: smoothly glides to top via Lenis.
 * - On another route (e.g. scrolled down on `/projects`): navigates to `/`
 *   with `{ scroll: false }` so Next.js does NOT snap to `y = 0`, then glides
 *   smoothly from the bottom/current offset up to `y = 0` via Lenis.
 */
export function useSmoothHomeNav() {
  return useContext(HomeNavContext);
}

export default function SmoothScrollProvider({
  children,
}: SmoothScrollProviderProps) {
  const lenisRef = useRef<Lenis | null>(null);
  const pendingHomeScrollRef = useRef<{ fromY: number } | null>(null);
  const pathname = usePathname();
  const router = useRouter();

  const smoothScrollToTop = useCallback((duration = 1.2) => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion) {
      window.scrollTo({ top: 0, behavior: "auto" });
      return;
    }

    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(0, {
        duration,
        easing: (t) => 1 - Math.pow(1 - t, 3.2),
      });
      return;
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const handleHomeClick = useCallback<HomeNavHandler>(
    (event, afterAction) => {
      // Preserve browser defaults for modified / middle clicks (open in new tab)
      if (
        event.defaultPrevented ||
        event.button !== 0 ||
        event.metaKey ||
        event.ctrlKey ||
        event.shiftKey ||
        event.altKey
      ) {
        return;
      }

      event.preventDefault();
      afterAction?.();

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (pathname === "/") {
        smoothScrollToTop(1.15);
        return;
      }

      const fromY = window.scrollY;
      if (prefersReducedMotion || fromY <= 40) {
        router.push("/");
        return;
      }

      pendingHomeScrollRef.current = { fromY };
      router.push("/", { scroll: false });
    },
    [pathname, router, smoothScrollToTop]
  );

  // Execute the deferred bottom-to-top glide once `/` mounts after cross-route click
  useEffect(() => {
    const pending = pendingHomeScrollRef.current;
    if (!pending || pathname !== "/") return;
    pendingHomeScrollRef.current = null;

    let raf1 = 0;
    let raf2 = 0;

    raf1 = window.requestAnimationFrame(() => {
      const lenis = lenisRef.current;
      if (lenis) lenis.resize();

      const maxScroll = Math.max(
        0,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const startY = Math.min(Math.max(window.scrollY, pending.fromY), maxScroll);

      if (startY > 40) {
        if (lenis) {
          lenis.scrollTo(startY, { immediate: true });
        } else {
          window.scrollTo({ top: startY, behavior: "auto" });
        }
      }

      raf2 = window.requestAnimationFrame(() => {
        smoothScrollToTop(1.3);
        ScrollTrigger.refresh();
      });
    });

    return () => {
      if (raf1) window.cancelAnimationFrame(raf1);
      if (raf2) window.cancelAnimationFrame(raf2);
    };
  }, [pathname, smoothScrollToTop]);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );

    if (prefersReducedMotion.matches) {
      return;
    }

    const lenis = new Lenis({
      lerp: 0.08,
      smoothWheel: true,
      anchors: true,
      autoRaf: false,
    });

    lenisRef.current = lenis;

    let isActive = true;
    let resizeFrame = 0;
    let refreshTimeout = 0;
    const refreshMeasurements = () => {
      if (!isActive) return;

      if (refreshTimeout) {
        window.clearTimeout(refreshTimeout);
      }

      refreshTimeout = window.setTimeout(() => {
        if (!isActive) return;

        if (resizeFrame) {
          window.cancelAnimationFrame(resizeFrame);
        }

        resizeFrame = window.requestAnimationFrame(() => {
          if (!isActive) return;

          resizeFrame = 0;
          refreshTimeout = 0;
          lenis.resize();
          ScrollTrigger.refresh();
        });
      }, 120);
    };
    const refreshMeasurementsSoon = () => {
      if (!isActive || refreshTimeout || resizeFrame) return;

      if (resizeFrame) {
        window.cancelAnimationFrame(resizeFrame);
      }

      resizeFrame = window.requestAnimationFrame(() => {
        if (!isActive) return;

        resizeFrame = 0;
        lenis.resize();
        ScrollTrigger.refresh();
      });
    };

    const updateScrollTrigger = () => ScrollTrigger.update();
    const updateLenis = (time: number) => {
      lenis.raf(time * 1000);
    };

    lenis.on("scroll", updateScrollTrigger);
    gsap.ticker.add(updateLenis);
    gsap.ticker.lagSmoothing(0);

    window.addEventListener("load", refreshMeasurements);
    window.addEventListener("resize", refreshMeasurements);

    void document.fonts?.ready.then(refreshMeasurements);
    refreshMeasurementsSoon();
    const refreshTimeouts = [
      window.setTimeout(refreshMeasurements, 250),
      window.setTimeout(refreshMeasurements, 1000),
    ];

    return () => {
      isActive = false;

      if (resizeFrame) {
        window.cancelAnimationFrame(resizeFrame);
      }
      if (refreshTimeout) {
        window.clearTimeout(refreshTimeout);
      }

      refreshTimeouts.forEach((timeout) => window.clearTimeout(timeout));
      window.removeEventListener("load", refreshMeasurements);
      window.removeEventListener("resize", refreshMeasurements);
      lenis.off("scroll", updateScrollTrigger);
      gsap.ticker.remove(updateLenis);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  return (
    <SmoothScrollContext.Provider value={lenisRef}>
      <HomeNavContext.Provider value={handleHomeClick}>
        {children}
      </HomeNavContext.Provider>
    </SmoothScrollContext.Provider>
  );
}
