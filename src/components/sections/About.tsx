import Image from "next/image";
import { about, aboutHeadline, aboutStats, siteConfig } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Button } from "@/components/ui/Button";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_360px] md:gap-12">
        {siteConfig.photo && (
          <Reveal className="w-full md:order-2">
            <div className="group relative">
              {/* Soft pink + violet glow */}
              <div
                aria-hidden="true"
                className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-br from-accent/30 via-violet-400/20 to-transparent blur-2xl transition-opacity duration-500 group-hover:opacity-80"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl shadow-[0_14px_36px_-20px_color-mix(in_srgb,var(--accent)_55%,transparent)] transition duration-300 group-hover:-translate-y-1 motion-reduce:transition-none motion-reduce:group-hover:translate-y-0 sm:aspect-[16/11] md:aspect-[4/5]">
                <Image
                  src={siteConfig.photo}
                  alt={`Portrait of ${siteConfig.name}`}
                  fill
                  sizes="(min-width: 768px) 360px, 100vw"
                  className="object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-transparent"
                />
                {/* Glass caption */}
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-lg bg-white/15 px-3 py-2 text-white backdrop-blur-md">
                  <span className="truncate text-sm font-medium">{siteConfig.name}</span>
                  <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full bg-white/20 px-2 py-0.5 text-[11px] font-medium">
                    <span className="h-1.5 w-1.5 rounded-full bg-accent shadow-[0_0_6px_var(--accent)]" />
                    KSHRD graduate
                  </span>
                </div>
              </div>
            </div>
          </Reveal>
        )}

        <Reveal>
          <h3 className="max-w-xl text-2xl font-bold tracking-tight sm:text-3xl">
            {aboutHeadline}
          </h3>
          <div className="mt-5 max-w-[65ch] space-y-4 text-muted">
            {about.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-3">
            <Button href="#projects">View projects</Button>
            <Button href="#contact" variant="outline">
              Contact me
            </Button>
          </div>
        </Reveal>
      </div>

      <ul className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
        {aboutStats.map((stat, index) => (
          <li key={stat.label}>
            <Reveal delay={index * 80} className="h-full">
              <SpotlightCard className="h-full">
                <p className="text-2xl font-bold text-accent sm:text-3xl">{stat.value}</p>
                <p className="mt-1 text-xs text-muted sm:text-sm">{stat.label}</p>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}
