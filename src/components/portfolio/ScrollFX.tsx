"use client";

import { useEffect } from "react";

/**
 * One place for all scroll-driven effects:
 *  - .reveal-clip image reveals via IntersectionObserver
 *  - parallax for [data-parallax="<speed>"] elements (writes --py)
 *  - page progress bar ([data-scroll-progress])
 * Everything is skipped when the user prefers reduced motion.
 */
export function ScrollFX() {
  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const selector = ".reveal-clip:not(.is-visible)";

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            io.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.08, rootMargin: "0px 0px -6% 0px" }
    );

    const observe = () => document.querySelectorAll(selector).forEach((el) => io.observe(el));
    observe();
    const mo = new MutationObserver(observe);
    mo.observe(document.body, { childList: true, subtree: true });

    // Every scroll-driven value eases towards its target, so wheel steps and
    // touch flicks read as one continuous movement.
    const EASE = 0.12;
    const state = new WeakMap<HTMLElement, number>();
    const ease = (el: HTMLElement, goal: number, eps: number) => {
      const prev = state.get(el);
      let next = prev === undefined ? goal : prev + (goal - prev) * EASE;
      if (Math.abs(goal - next) < eps) next = goal;
      state.set(el, next);
      return next;
    };

    let raf = 0;
    const update = () => {
      raf = 0;
      let moving = false;
      const vh = window.innerHeight;
      const doc = document.documentElement;
      const max = doc.scrollHeight - vh;
      const bar = document.querySelector<HTMLElement>("[data-scroll-progress]");
      if (bar) bar.style.transform = `scaleX(${max > 0 ? Math.min(1, window.scrollY / max) : 0})`;

      if (reduce) return;
      const hero = document.querySelector<HTMLElement>("[data-hero]");
      if (hero) {
        const goal = Math.min(1, Math.max(0, window.scrollY / hero.offsetHeight));
        const hp = ease(hero, goal, 0.0005);
        if (hp !== goal) moving = true;
        hero.style.setProperty("--hp", hp.toFixed(4));
      }
      document.querySelectorAll<HTMLElement>("[data-parallax]").forEach((el) => {
        const speed = parseFloat(el.dataset.parallax || "0");
        const host = (el.closest("[data-parallax-host]") as HTMLElement | null) ?? el.parentElement ?? el;
        const rect = host.getBoundingClientRect();
        if (rect.bottom < -200 || rect.top > vh + 200) return;
        const goal = -(rect.top + rect.height / 2 - vh / 2) * speed;
        const py = ease(el, goal, 0.05);
        if (py !== goal) moving = true;
        el.style.setProperty("--py", `${py.toFixed(2)}px`);
      });
      if (moving) raf = requestAnimationFrame(update);
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);

    return () => {
      io.disconnect();
      mo.disconnect();
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2px]">
      <div data-scroll-progress className="h-full origin-left scale-x-0 bg-accent" />
    </div>
  );
}
