import Image from "next/image";
import { FaArrowUpRightFromSquare, FaGithub } from "react-icons/fa6";
import { cn } from "@/lib/cn";
import type { Project } from "@/types";

const linkClass =
  "inline-flex items-center gap-2 rounded-lg px-3.5 py-2 text-sm font-medium transition";

import { TechTag, toneOf } from "@/lib/tech";

/** Modern project card: cover image, gradient fade, tags, and action links. */
export function ProjectCard({
  project,
  featured = false,
}: {
  project: Project;
  featured?: boolean;
}) {
  return (
    <article
      style={
        {
          "--tone": toneOf(project.tags),
        } as React.CSSProperties
      }
      className={cn(
        "group flex h-full flex-col overflow-hidden rounded-xl border border-border bg-background p-2 transition duration-300",
        "hover:-translate-y-1 hover:border-[color-mix(in_srgb,var(--tone)_45%,transparent)] hover:shadow-[0_8px_20px_-12px_color-mix(in_srgb,var(--tone)_35%,transparent)]",
        "motion-reduce:transition-none motion-reduce:hover:translate-y-0",
        featured && "md:col-span-2 md:flex-row",
      )}
    >
      {project.image && (
        <div
          className={cn(
            "relative aspect-[16/10] overflow-hidden rounded-lg",
            featured && "md:aspect-auto md:min-h-72 md:w-3/5",
          )}
        >
          <Image
            src={project.image}
            alt={`${project.title} preview`}
            fill
            sizes={featured ? "(min-width: 768px) 520px, 100vw" : "(min-width: 768px) 440px, 100vw"}
            className="object-cover transition duration-700 group-hover:scale-105 motion-reduce:transition-none motion-reduce:group-hover:scale-100"
          />
          {/* Fade into the card body on mobile / next to the text on desktop */}
          <div
            aria-hidden="true"
            className={cn(
              "absolute inset-0 bg-gradient-to-t from-[color-mix(in_srgb,var(--tone)_35%,black)]/60 via-transparent to-transparent",
              featured && "md:bg-gradient-to-r",
            )}
          />
          {featured && (
            <span className="absolute left-3 top-3 rounded-full bg-[var(--tone)] px-2.5 py-1 text-xs font-medium text-white">
              Featured
            </span>
          )}
        </div>
      )}

      <div className="flex flex-1 flex-col p-4 sm:p-5">
        <h3 className="text-lg font-semibold leading-snug transition-colors duration-300 group-hover:text-[var(--tone)]">{project.title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tags.map((tag) => (
            <TechTag key={tag} tag={tag} />
          ))}
        </ul>

        {(project.href || project.repo) && (
          <div className="mt-5 flex flex-wrap gap-2">
            {project.href && (
              <a
                href={project.href}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(linkClass, "bg-[var(--tone)] text-white hover:opacity-90")}
              >
                Live demo <FaArrowUpRightFromSquare size={12} />
              </a>
            )}
            {project.repo && (
              <a
                href={project.repo}
                target="_blank"
                rel="noopener noreferrer"
                className={cn(linkClass, "border border-border hover:bg-border/40")}
              >
                <FaGithub size={14} /> Code
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
