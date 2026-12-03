"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/cn";
import type { NavLink } from "@/types";

/**
 * Desktop nav. A soft pill glides to the link you hover (or focus) and rests
 * on the section you're currently reading; that link also turns accent-colored.
 */
export function NavLinks({
  links,
  className,
}: {
  links: NavLink[];
  className?: string;
}) {
  const listRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(-1);
  const [hover, setHover] = useState<number | null>(null);
  const [box, setBox] = useState<{ left: number; width: number } | null>(null);

  // Scroll-spy: the last section whose top has passed 35% of the viewport.
  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.35;
      let current = -1;
      links.forEach((link, index) => {
        const el = document.getElementById(link.href.replace("#", ""));
        if (el && el.getBoundingClientRect().top <= line) current = index;
      });
      setActive(current);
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
  }, [links]);

  // Place the pill under the hovered link, else the active one.
  const target = hover ?? (active >= 0 ? active : null);
  useEffect(() => {
    const item = target === null ? null : listRef.current?.children[target + 1];
    if (item instanceof HTMLElement)
      setBox({ left: item.offsetLeft, width: item.offsetWidth });
    else setBox(null);
  }, [target]);

  return (
    <nav className={className}>
      <ul
        ref={listRef}
        onMouseLeave={() => setHover(null)}
        className="relative flex items-center gap-1 text-sm"
      >
        {/* Gliding pill (first child, so link i is child i + 1) */}
        <li
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute inset-y-0 rounded-full transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
            hover !== null
              ? "bg-foreground/[0.07]"
              : "bg-accent/20 text-pink-500",
            box ? "opacity-100" : "opacity-0",
          )}
          style={{ left: box?.left ?? 0, width: box?.width ?? 0 }}
        />
        {links.map((link, index) => (
          <li
            key={link.href}
            className={cn("relative", link.wideOnly && "hidden xl:block")}
          >
            <a
              href={link.href}
              aria-current={index === active ? "true" : undefined}
              onMouseEnter={() => setHover(index)}
              onFocus={() => setHover(index)}
              onBlur={() => setHover(null)}
              className={cn(
                "block rounded-full px-3 py-1.5 transition-colors duration-200",
                "outline-none focus-visible:ring-2 focus-visible:ring-accent/60",
                index === active || hover === index
                  ? "text-foreground"
                  : "text-muted",
                index === active && "font-medium text-accent",
              )}
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
