import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Skills } from "@/components/sections/Skills";
import { Experience } from "@/components/sections/Experience";
import { Achievements } from "@/components/sections/Achievements";
import { Gallery } from "@/components/sections/Gallery";
import { Projects } from "@/components/sections/Projects";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  return (
    <>
      <Hero />
      <div className="mx-auto max-w-4xl px-6">
        <About />
        <Skills />
        <Experience />
        <Achievements />
        <Gallery />
        <Projects />
        <Contact />
      </div>
    </>
  );
}
