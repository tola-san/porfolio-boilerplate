import type { NavLink, SocialLink } from "@/types";
import { profile } from "@/lib/content";

// Text content lives in content/profile.md — edit that file, not this one.
export { about, aboutHeadline, aboutStats, achievements, contact, experience, gallery, projects } from "@/lib/content";

export const siteConfig = {
  name: profile.name,
  role: profile.role,
  tagline: profile.tagline,
  description: profile.description,
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  email: profile.email,
  photo: profile.photo,
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Education", href: "#experience" },
  { label: "Achievements", href: "#achievements", wideOnly: true },
  { label: "Gallery", href: "#gallery", wideOnly: true },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const socialLinks: SocialLink[] = [
  { label: "GitHub", href: profile.github },
  { label: "LinkedIn", href: profile.linkedin },
  { label: "Telegram", href: profile.telegram },
].filter((link): link is SocialLink => Boolean(link.href));
