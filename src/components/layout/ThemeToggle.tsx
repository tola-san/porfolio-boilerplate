"use client";

import { cn } from "@/lib/cn";

/**
 * Sliding sun/moon switch. The new theme spreads out from the button as a
 * circle (View Transitions API); browsers without it, or users who prefer
 * reduced motion, get an instant switch.
 */
export function ThemeToggle({ className }: { className?: string }) {
  function apply(next: "light" | "dark") {
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem("theme", next);
    } catch {}
  }

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const root = document.documentElement;
    const next = root.dataset.theme === "dark" ? "light" : "dark";
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduce || !document.startViewTransition) {
      apply(next);
      return;
    }

    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));

    const transition = document.startViewTransition(() => apply(next));
    transition.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 650, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    });
  }

  return (
    <button
      type="button"
      aria-label="Toggle light / dark theme"
      onClick={toggle}
      className={cn(
        "group relative h-7 w-14 shrink-0 rounded-full border border-border bg-border/40 p-0.5 transition-colors duration-500",
        "dark:bg-accent/20 dark:border-accent/40",
        className,
      )}
    >
      {/* Knob: slides right in dark mode */}
      <span
        className={cn(
          "relative block h-[22px] w-[22px] rounded-full bg-white text-accent shadow-md",
          "transition-transform duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)] dark:translate-x-[28px] dark:bg-neutral-900",
          "group-active:scale-90",
        )}
      >
        {/* Sun (light mode) */}
        <svg
          className="absolute inset-0 m-auto h-3.5 w-3.5 rotate-0 scale-100 opacity-100 transition-all duration-500 dark:-rotate-90 dark:scale-0 dark:opacity-0"
          viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
        {/* Moon (dark mode) */}
        <svg
          className="absolute inset-0 m-auto h-3.5 w-3.5 rotate-90 scale-0 opacity-0 transition-all duration-500 dark:rotate-0 dark:scale-100 dark:opacity-100"
          viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"
        >
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z" />
        </svg>
      </span>
    </button>
  );
}
