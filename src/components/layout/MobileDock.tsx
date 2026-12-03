"use client";

import { useEffect, useState } from "react";
import {
  FaBriefcase,
  FaCode,
  FaEnvelope,
  FaFolderOpen,
  FaImages,
  FaTrophy,
  FaHome,
  FaUser,
} from "react-icons/fa";
import { cn } from "@/lib/cn";

// `id: null` = top of the page.
const items = [
  { label: "Home", id: null, icon: <FaHome size={18} /> },
  { label: "About", id: "about", icon: <FaUser size={16} /> },
  { label: "Skills", id: "skills", icon: <FaCode size={17} /> },
  { label: "Education", id: "experience", icon: <FaBriefcase size={16} /> },
  { label: "Achievements", id: "achievements", icon: <FaTrophy size={16} /> },
  { label: "Gallery", id: "gallery", icon: <FaImages size={16} /> },
  { label: "Projects", id: "projects", icon: <FaFolderOpen size={17} /> },
  { label: "Contact", id: "contact", icon: <FaEnvelope size={16} /> },
];

/**
 * Phone-only navigation: an iOS-style glass pill with a sliding highlight
 * behind the section you're viewing. Hidden from 640px up.
 */
export function MobileDock() {
  const [active, setActive] = useState(0);

  useEffect(() => {
    let frame = 0;
    const update = () => {
      frame = 0;
      const line = window.innerHeight * 0.4;
      let current = 0;
      items.forEach((item, index) => {
        if (!item.id) return;
        const el = document.getElementById(item.id);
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
  }, []);

  function go(id: string | null) {
    if (!id) window.scrollTo({ top: 0, behavior: "smooth" });
    else document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <nav
      aria-label="Sections"
      style={{ "--i": active } as React.CSSProperties}
      className={cn(
        "fixed bottom-4 left-1/2 z-30 flex -translate-x-1/2 gap-0.5 rounded-full p-1.5 lg:hidden",
        // Glass: translucent, blurred, bright rim
        "border border-white/90 bg-white/55 backdrop-blur-2xl backdrop-saturate-[1.8]",
        "shadow-[0_12px_32px_-8px_rgba(24,24,27,0.28),inset_0_1px_0_#fff]",
        "dark:border-white/20 dark:bg-white/10",
        "dark:shadow-[0_14px_36px_-10px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,255,255,0.4)]",
      )}
    >
      {/* Sliding highlight pill */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute left-1.5 top-1.5 h-10 w-10 rounded-2xl",
          "bg-accent/15 ring-1 ring-accent/30 dark:bg-white/15 dark:ring-white/25",
          "translate-x-[calc(var(--i)*(2.5rem+0.125rem))] transition-transform duration-300",
          "ease-[cubic-bezier(0.34,1.56,0.64,1)] motion-reduce:transition-none",
        )}
      />
      {items.map((item, index) => (
        <button
          key={item.label}
          type="button"
          aria-label={item.label}
          aria-current={index === active ? "true" : undefined}
          onClick={() => go(item.id)}
          className={cn(
            "relative flex h-10 w-10 items-center justify-center rounded-full transition-colors duration-300 active:scale-90",
            index === active ? "text-accent" : "text-foreground/55",
          )}
        >
          {item.icon}
        </button>
      ))}
    </nav>
  );
}
