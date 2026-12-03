import { siteConfig } from "@/data/site";
import { Button } from "@/components/ui/Button";
import { HeroGalaxy } from "@/components/sections/HeroGalaxy";

export function Hero() {
  return (
    <section className="relative isolate overflow-hidden bg-white text-neutral-900 dark:bg-black dark:text-white">
      <div className="absolute inset-0 -z-10">
        <HeroGalaxy />
      </div>
      <div className="mx-auto max-w-4xl px-5 py-20 sm:px-6 sm:py-40">
        <p className="text-sm font-medium text-accent">{siteConfig.role}</p>
        <h1 className="mt-3 text-4xl font-bold tracking-tight sm:text-6xl">
          Hi, I&apos;m {siteConfig.name}.
        </h1>
        <p className="mt-5 max-w-xl text-base text-neutral-600 dark:text-gray-300 sm:mt-6 sm:text-lg">
          {siteConfig.tagline}
        </p>
        <div className="mt-8 flex flex-wrap gap-3">
          <Button href="#projects">View projects</Button>
          <Button
            href="#contact"
            variant="outline"
            className="border-black/20 hover:bg-black/5 dark:border-white/30 dark:hover:bg-white/10"
          >
            Contact me
          </Button>
        </div>
      </div>
    </section>
  );
}
