import Link from "next/link";
import { NavLinks } from "@/components/layout/NavLinks";
import { ThemeToggle } from "@/components/layout/ThemeToggle";
import { Button } from "@/components/ui/Button";
import GradientText from "@/components/ui/GradientText";
import { navLinks, siteConfig } from "@/data/site";

/** Floating glass pill navbar (laptop and up). Smaller screens use the bottom dock. */
export function Header() {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-4 z-20 hidden px-4 lg:block">
      <div
        className={[
          "pointer-events-auto mx-auto flex max-w-5xl items-center justify-between gap-4 rounded-full p-1 pl-6 pr-2 xl:max-w-6xl",
          // Frosted glass with a bright top rim and a hairline edge
          "border border-border bg-background/55 backdrop-blur-2xl backdrop-saturate-150",
          "shadow-[0_4px_14px_-6px_rgba(0,0,0,0.18),inset_0_1px_0_rgba(255,255,255,0.3)]",
          "dark:border-white/15 dark:bg-white/[0.06]",
        ].join(" ")}
      >
        <Link href="/" className="whitespace-nowrap font-display font-semibold">
          <GradientText
            colors={["#f6339a", "#a78bfa", "#f6339a"]}
            animationSpeed={10}
          >
            {siteConfig.name}
          </GradientText>
        </Link>

        <NavLinks links={navLinks} />

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <Button
            href="#contact"
            className="rounded-full px-5 py-2 shadow-[0_6px_20px_-6px_var(--accent)] transition hover:brightness-110 hover:shadow-[0_8px_26px_-6px_var(--accent)] active:scale-95"
          >
            Contact me
          </Button>
        </div>
      </div>
    </header>
  );
}
