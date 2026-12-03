"use client";

import { FaJava, FaRobot } from "react-icons/fa";
import {
  SiAndroid,
  SiCss,
  SiDocker,
  SiFigma,
  SiGit,
  SiHtml5,
  SiJavascript,
  SiKotlin,
  SiMysql,
  SiNextdotjs,
  SiPostgresql,
  SiReact,
  SiSpringboot,
  SiTypescript,
} from "react-icons/si";
import { Section } from "@/components/ui/Section";
import LogoLoop from "@/components/ui/LogoLoop";

// Ordered by strength: frontend & UI/UX first, then mobile, backend, data/DevOps.
const techLogos = [
  { node: <SiNextdotjs />, title: "Next.js" },
  { node: <SiReact />, title: "React", hoverColor: "#61dafb" },
  { node: <SiTypescript />, title: "TypeScript", hoverColor: "#3178c6" },
  { node: <SiJavascript />, title: "JavaScript", hoverColor: "#f7df1e" },
  { node: <SiHtml5 />, title: "HTML5", hoverColor: "#e34f26" },
  { node: <SiCss />, title: "CSS3", hoverColor: "#1572b6" },
  { node: <SiFigma />, title: "Figma", hoverColor: "#f24e1e" },
  { node: <FaRobot />, title: "AI / LLM & RAG", hoverColor: "#f6339a" },
  { node: <SiKotlin />, title: "Kotlin", hoverColor: "#7f52ff" },
  { node: <SiAndroid />, title: "Android", hoverColor: "#3ddc84" },
  { node: <FaJava />, title: "Java", hoverColor: "#f89820" },
  { node: <SiSpringboot />, title: "Spring Boot", hoverColor: "#6db33f" },
  { node: <SiPostgresql />, title: "PostgreSQL", hoverColor: "#4169e1" },
  { node: <SiMysql />, title: "MySQL", hoverColor: "#4479a1" },
  { node: <SiGit />, title: "Git", hoverColor: "#f05032" },
  { node: <SiDocker />, title: "Docker", hoverColor: "#2496ed" },
];

export function Skills() {
  return (
    <Section id="skills" title="Skills">
      <LogoLoop
        logos={techLogos}
        speed={70}
        direction="left"
        logoHeight={44}
        gap={56}
        hoverSpeed={0}
        scaleOnHover
        labels="hover"
        muted={0.5}
        ariaLabel="Technologies I work with"
        className="text-foreground"
      />
    </Section>
  );
}
