"use client";

import { useEffect, useRef } from "react";

/**
 * Vertical stepper. The accent line fills as you scroll and each dot lights
 * up (with a small pop) when the line reaches it. Children must be <li>s
 * whose dot has `data-dot`.
 */
export function Timeline({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLOListElement>(null);

  useEffect(() => {
    const list = ref.current;
    if (!list) return;
    const steps = Array.from(list.querySelectorAll<HTMLElement>(":scope > li"));
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = list.getBoundingClientRect();
      const filled = reduce
        ? rect.height
        : Math.min(Math.max(window.innerHeight * 0.6 - rect.top, 0), rect.height);
      list.style.setProperty("--fill", `${filled}px`);
      for (const step of steps) {
        const reached = step.offsetTop + 8 <= filled;
        if (reached) step.setAttribute("data-reached", "");
        else step.removeAttribute("data-reached");
      }
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <ol ref={ref} className="relative space-y-6 pl-8 sm:space-y-8">
      {/* Track */}
      <div aria-hidden="true" className="absolute bottom-0 left-0 top-2 w-px bg-border" />
      {/* Fill, grows with scroll */}
      <div
        aria-hidden="true"
        className="absolute left-0 top-2 w-px bg-gradient-to-b from-accent to-accent shadow-[0_0_8px_var(--accent)] transition-[height] duration-150 ease-out motion-reduce:transition-none"
        style={{ height: "var(--fill, 0px)" }}
      />
      {children}
    </ol>
  );
}
