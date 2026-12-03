import fs from "node:fs";
import path from "node:path";
import type { Achievement, GalleryItem, ExperienceItem, Project } from "@/types";

/** Reads content/profile.md — the single source of truth for portfolio text. */

const raw = fs
  .readFileSync(path.join(process.cwd(), "content", "profile.md"), "utf8")
  .replace(/\r\n/g, "\n")
  .replace(/<!--[\s\S]*?-->/g, "");

const [head, ...blocks] = raw.split(/^## /m);

const sections: Record<string, string> = {};
for (const block of blocks) {
  const nl = block.indexOf("\n");
  sections[block.slice(0, nl).trim().toLowerCase()] = block.slice(nl + 1).trim();
}

function keyValues(text: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const line of text.split("\n")) {
    const m = line.match(/^([a-z]+):\s*(.*)$/i);
    if (m) out[m[1].toLowerCase()] = m[2].trim();
  }
  return out;
}

const list = (value = "") => value.split(",").map((s) => s.trim()).filter(Boolean);

/** Splits "### Title | a | b" entries into { header parts, body lines }. */
function entries(text = "") {
  return text
    .split(/^### /m)
    .slice(1)
    .map((chunk) => {
      const [first, ...rest] = chunk.trim().split("\n");
      return { parts: first.split("|").map((s) => s.trim()), lines: rest };
    });
}

export const profile = keyValues(head);

export const aboutHeadline = sections["about headline"] ?? "";
export const about = (sections["about"] ?? "").split(/\n\s*\n/).filter(Boolean);

export const aboutStats = (sections["stats"] ?? "")
  .split("\n")
  .map((l) => l.replace(/^-\s*/, "").split("|").map((s) => s.trim()))
  .filter((p) => p.length === 2)
  .map(([value, label]) => ({ value, label }));

export const experience: ExperienceItem[] = entries(sections["education"]).map(
  ({ parts, lines }) => ({
    role: parts[0],
    org: parts[1] ?? "",
    period: parts[2] ?? "",
    current: parts[3] === "current",
    bullets: lines.filter((l) => l.startsWith("- ")).map((l) => l.slice(2).trim()),
    tags: list(keyValues(lines.join("\n")).tags),
  }),
);

export const projects: Project[] = entries(sections["projects"]).map(({ parts, lines }) => {
  const kv = keyValues(lines.join("\n"));
  return {
    title: parts[0],
    description: lines.filter((l) => l.trim() && !/^[a-z]+:/i.test(l)).join(" ").trim(),
    tags: list(kv.tags),
    image: kv.image,
    href: kv.href,
    repo: kv.repo,
  };
});

export const achievements: Achievement[] = entries(sections["achievements"]).map(
  ({ parts, lines }) => {
    const kv = keyValues(lines.join("\n"));
    return {
      title: parts[0],
      platform: parts[1] ?? "",
      date: parts[2] ?? "",
      caption: lines.filter((l) => l.trim() && !/^[a-z]+:/i.test(l)).join(" ").trim(),
      image: kv.image,
      href: kv.href,
    };
  },
);

export const gallery: GalleryItem[] = (sections["gallery"] ?? "")
  .split("\n")
  .filter((l) => l.startsWith("- "))
  .map((l, index) => {
    const [img, title = "", description = ""] = l.slice(2).split("|").map((x) => x.trim());
    let width: number | undefined;
    let height: number | undefined;
    try {
      const q = new URL(img, "http://x").searchParams;
      width = Number(q.get("w")) || undefined;
      height = Number(q.get("h")) || undefined;
    } catch {}
    return { id: String(index), img, title, description, width, height };
  });

const [contactHeading = "", ...contactBody] = (sections["contact"] ?? "").split("\n");
export const contact = { heading: contactHeading.trim(), text: contactBody.join(" ").trim() };
