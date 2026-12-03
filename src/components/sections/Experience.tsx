import { experience } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { Timeline } from "@/components/ui/Timeline";
import { Reveal } from "@/components/ui/Reveal";
import { TechTag, toneOf } from "@/lib/tech";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function Experience() {
  return (
    <Section id="experience" title="Education & Training">
      <Timeline>
        {experience.map((item, index) => (
          <li
            key={`${item.org}-${item.period}`}
            className="group relative"
            style={{ "--tone": toneOf(item.tags) } as React.CSSProperties}
          >
            <span
              aria-hidden="true"
              data-dot
              className="absolute top-2 -left-[calc(2rem+5.5px)] flex h-3 w-3"
            >
              {item.current && (
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
              )}
              <span className="relative inline-flex h-3 w-3 rounded-full border border-accent bg-background transition-all duration-500 group-data-[reached]:scale-125 group-data-[reached]:bg-accent group-data-[reached]:shadow-[0_0_14px_var(--accent)] motion-reduce:transition-none" />
            </span>
            <Reveal delay={index * 80}>
              <SpotlightCard>
                <p className="text-xs font-medium uppercase tracking-wide text-muted">
                  <time>{item.period}</time>
                </p>
                <h3 className="mt-1 font-semibold">
                  {item.role}
                  <span className="font-normal text-muted"> · {item.org}</span>
                </h3>
                <ul className="mt-3 list-disc space-y-1 pl-4 text-sm text-muted marker:text-accent">
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <TechTag key={tag} tag={tag} />
                  ))}
                </ul>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </Timeline>
    </Section>
  );
}
