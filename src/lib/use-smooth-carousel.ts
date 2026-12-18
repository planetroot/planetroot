"use client";

import { useEffect, useRef, useCallback } from "react";

interface UseSmoothCarouselOptions {
  itemCount: number;
  speedPxPerMs?: number;
}

/**
 * Shared smooth horizontal auto-scroll engine:
 * - Pauses automatically when off-screen (IntersectionObserver) or tab hidden
 * - Caches loop width via ResizeObserver (zero forced layout thrashing in rAF)
 * - Cleanly yields to hover, touch, and arrow navigation without hanging
 */
export function useSmoothCarousel({
  itemCount,
  speedPxPerMs = 0.042,
}: UseSmoothCarouselOptions) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const isPausedRef = useRef(false);
  const isVisibleRef = useRef(true);
  const loopWidthRef = useRef(0);
  const resumeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const measureLoopWidth = useCallback(() => {
    const el = scrollRef.current;
    if (!el || itemCount <= 0) {
      loopWidthRef.current = 0;
      return;
    }
    const firstChild = el.children[0] as HTMLElement | undefined;
    const secondSetChild = el.children[itemCount] as HTMLElement | undefined;
    if (firstChild && secondSetChild) {
      loopWidthRef.current = secondSetChild.offsetLeft - firstChild.offsetLeft;
    } else if (el.scrollWidth > 0) {
      loopWidthRef.current = el.scrollWidth / 3;
    }
  }, [itemCount]);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el || itemCount <= 0) return;

    measureLoopWidth();

    let resizeObserver: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      resizeObserver = new ResizeObserver(() => {
        measureLoopWidth();
      });
      resizeObserver.observe(el);
    }

    let intersectionObserver: IntersectionObserver | null = null;
    if (typeof IntersectionObserver !== "undefined") {
      intersectionObserver = new IntersectionObserver(
        (entries) => {
          for (const entry of entries) {
            isVisibleRef.current = entry.isIntersecting;
          }
        },
        { threshold: 0.05 }
      );
      intersectionObserver.observe(el);
    }

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    let animId = 0;
    let lastTime = performance.now();
    let carry = 0;

    const tick = (now: number) => {
      const delta = Math.min(Math.max(now - lastTime, 0), 48);
      lastTime = now;

      if (
        !prefersReducedMotion &&
        isVisibleRef.current &&
        !isPausedRef.current &&
        typeof document !== "undefined" &&
        !document.hidden &&
        scrollRef.current
      ) {
        const container = scrollRef.current;
        const loopWidth = loopWidthRef.current;

        carry += delta * speedPxPerMs;
        const step = Math.floor(carry);

        if (step >= 1) {
          carry -= step;
          const nextLeft = container.scrollLeft + step;
          if (loopWidth > 20 && nextLeft >= loopWidth * 2) {
            container.scrollLeft = nextLeft - loopWidth;
          } else {
            container.scrollLeft = nextLeft;
          }
        }
      } else {
        carry = 0;
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
      resizeObserver?.disconnect();
      intersectionObserver?.disconnect();
      if (resumeTimerRef.current) {
        clearTimeout(resumeTimerRef.current);
        resumeTimerRef.current = null;
      }
    };
  }, [itemCount, speedPxPerMs, measureLoopWidth]);

  const pauseCarousel = useCallback(() => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    isPausedRef.current = true;
  }, []);

  const resumeCarousel = useCallback((delayMs = 0) => {
    if (resumeTimerRef.current) {
      clearTimeout(resumeTimerRef.current);
      resumeTimerRef.current = null;
    }
    if (delayMs <= 0) {
      isPausedRef.current = false;
      return;
    }
    resumeTimerRef.current = setTimeout(() => {
      isPausedRef.current = false;
      resumeTimerRef.current = null;
    }, delayMs);
  }, []);

  const scrollByStep = useCallback(
    (direction: "left" | "right", fallbackAmount = 280) => {
      const el = scrollRef.current;
      if (!el) return;
      pauseCarousel();

      const firstCard = el.firstElementChild as HTMLElement | null;
      const scrollAmount = firstCard ? firstCard.offsetWidth + 20 : fallbackAmount;
      const loopWidth = loopWidthRef.current;

      if (direction === "left" && el.scrollLeft < scrollAmount && loopWidth > 20) {
        el.scrollLeft += loopWidth;
      }

      el.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
      resumeCarousel(2600);
    },
    [pauseCarousel, resumeCarousel]
  );

  const carouselInteractionProps = {
    onMouseEnter: pauseCarousel,
    onMouseLeave: () => resumeCarousel(0),
    onTouchStart: pauseCarousel,
    onTouchEnd: () => resumeCarousel(2200),
    onTouchCancel: () => resumeCarousel(1800),
  };

  return {
    scrollRef,
    scrollByStep,
    carouselInteractionProps,
  };
}
