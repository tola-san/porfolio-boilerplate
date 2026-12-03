import {
  SiAndroid,
  SiDocker,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiSpring,
  SiSpringboot,
  SiTypescript,
} from "react-icons/si";
import { FaJava } from "react-icons/fa";

type Tech = { icon: React.ReactNode; color: string };

/** Brand icon + colour per technology. The first matching tag sets a card's tone. */
const tech: Record<string, Tech> = {
  "next.js": { icon: <SiNextdotjs />, color: "var(--foreground)" },
  react: { icon: <SiReact />, color: "#00b8d9" },
  typescript: { icon: <SiTypescript />, color: "#3178c6" },
  javascript: { icon: <SiJavascript />, color: "#d4a900" },
  "html/css": { icon: <SiHtml5 />, color: "#e34f26" },
  kotlin: { icon: <SiKotlin />, color: "#7f52ff" },
  android: { icon: <SiAndroid />, color: "#3ddc84" },
  java: { icon: <FaJava />, color: "#e76f00" },
  spring: { icon: <SiSpring />, color: "#6db33f" },
  "spring boot": { icon: <SiSpringboot />, color: "#6db33f" },
  git: { icon: <SiGit />, color: "#f05032" },
  docker: { icon: <SiDocker />, color: "#2496ed" },
  postgresql: { icon: <SiPostgresql />, color: "#336791" },
};

const lookup = (tag: string) => tech[tag.toLowerCase()];

/** Tone for a card: colour of the first recognised tag, else the site accent. */
export const toneOf = (tags: string[]) =>
  tags.map(lookup).find(Boolean)?.color ?? "var(--accent)";

/** Tag chip tinted with the card's `--tone`, with the brand icon when known. */
export function TechTag({ tag }: { tag: string }) {
  const t = lookup(tag);
  return (
    <li className="inline-flex items-center gap-1.5 rounded-full bg-[color-mix(in_srgb,var(--tone)_10%,transparent)] px-2.5 py-0.5 text-xs font-medium text-[color-mix(in_srgb,var(--tone)_80%,var(--foreground))] ring-1 ring-inset ring-[color-mix(in_srgb,var(--tone)_18%,transparent)]">
      {t && (
        <span aria-hidden="true" style={{ color: t.color }}>
          {t.icon}
        </span>
      )}
      {tag}
    </li>
  );
}
