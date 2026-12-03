import { gallery } from "@/data/site";
import { Section } from "@/components/ui/Section";
import { GalleryGrid } from "@/components/sections/GalleryGrid";

export function Gallery() {
  if (gallery.length === 0) return null;

  return (
    <Section id="gallery" title="Gallery">
      <p className="mb-6 max-w-xl text-muted">
        Moments from training, projects and team work. Tap a photo to view it larger.
      </p>
      <GalleryGrid items={gallery} />
    </Section>
  );
}
