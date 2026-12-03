"use client";

import { useEffect, useState } from "react";
import Galaxy from "@/components/ui/Galaxy";

/** The hero starfield; switches to a light-background look with the site theme. */
export function HeroGalaxy() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setLight(root.dataset.theme === "light");
    sync();
    const observer = new MutationObserver(sync);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, []);

  return (
    <Galaxy
      density={light ? 1.2 : 1}
      glowIntensity={light ? 0.3 : 0.3}
      flareIntensity={0}
      starSpeed={0.5}
      mouseRepulsion
      clickWarp
      saturation={light ? 0.8 : 0.35}
      lightMode={light}
      // add more here
      starColors={light ? ["#f6339a", "#7c3aed", "#334155"] : ["#f6339a", "#ffffff", "#a78bfa"]}
      twinkleIntensity={0.6}
      rotationSpeed={0.05}
      layers={5}
      direction="backward"
      repulsionStrength={3}
    />
  );
}
