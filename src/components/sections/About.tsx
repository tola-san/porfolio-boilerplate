import Image from "next/image";
import { about, aboutHeadline, aboutStats, siteConfig } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Button } from "@/components/ui/Button";

export function About() {
  return (
    <Section id="about" title="About">
      <div className="grid items-center gap-8 md:grid-cols-[1fr_280px] md:gap-12">
        {siteConfig.photo && (
          <Reveal className="mx-auto w-full max-w-[260px] md:order-2 md:max-w-none">
            <div className="relative">
              <div
                aria-hidden="true"
                className="absolute -inset-3 -z-10 rounded-xl bg-accent/25 blur-2xl"
              />
              <div className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border">
                <Image
                  src={siteConfig.photo}
                  alt={`Portrait of ${siteConfig.name}`}
                  fill
                  sizes="(min-width: 768px) 280px, 260px"
                  className="object-cover"
                />
              </div>
              <span className="absolute -bottom-3 left-4 rounded-full border border-border bg-background px-3 py-1 text-xs font-medium shadow-sm">
                <span className="text-accent">●</span> KSHRD graduate
              </span>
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
