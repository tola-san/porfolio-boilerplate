import type { CSSProperties, ReactNode } from "react";

export interface DockItem {
  label?: string;
  icon?: ReactNode;
  onClick?: () => void;
  separator?: boolean;
  menu?: unknown[];
  [key: string]: unknown;
}

export interface DockProps {
  items?: DockItem[];
  position?: "bottom" | "top" | "left" | "right";
  theme?: "dark" | "light";
  baseItemSize?: number;
  magnification?: number;
  distance?: number;
  panelHeight?: number;
  gap?: number;
  roundness?: number;
  spring?: { mass: number; stiffness: number; damping: number };
  bounce?: boolean;
  autoHide?: boolean;
  tiles?: boolean;
  showLabels?: boolean;
  showIndicators?: boolean;
  showBadges?: boolean;
  badgeColor?: string;
  accentColor?: string;
  className?: string;
  style?: CSSProperties;
}

declare const Dock: (props: DockProps) => JSX.Element;
export default Dock;
