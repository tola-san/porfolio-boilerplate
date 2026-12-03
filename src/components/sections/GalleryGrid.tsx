"use client";

import { useEffect, useState } from "react";
import Masonry, { type MasonryItem } from "@/components/ui/Masonry";

/** Two columns on phones, as many as fit (about 200px each) from 640px up. */
export function GalleryGrid({ items }: { items: MasonryItem[] }) {
  const [phone, setPhone] = useState(true);

  useEffect(() => {
    const query = window.matchMedia("(max-width: 639px)");
    const sync = () => setPhone(query.matches);
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);

  return (
    <Masonry
      items={items}
      columns={phone ? 2 : "auto"}
      columnWidth={200}
      gap={phone ? 8 : 12}
      radius={12}
      animateFrom="bottom"
      stagger={0.06}
      blurToFocus
      hoverEffect="zoom"
      captions="hover"
      draggable={false}
    />
  );
}
