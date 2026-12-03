export interface NavLink {
  label: string;
  href: string;
  /** Only show in the top bar on extra-wide screens (always in the phone dock). */
  wideOnly?: boolean;
}

export interface Project {
  title: string;
  description: string;
  tags: string[];
  image?: string;
  href?: string;
  repo?: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export interface ExperienceItem {
  role: string;
  org: string;
  period: string;
  bullets: string[];
  tags: string[];
  current?: boolean;
}

export interface Achievement {
  title: string;
  platform: string;
  date: string;
  caption: string;
  image?: string;
  href?: string;
}

export interface GalleryItem {
  id: string;
  img: string;
  title: string;
  description: string;
  width?: number;
  height?: number;
}
