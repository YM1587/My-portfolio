"use client";

import { Hero } from "@/components/portfolio/hero";
import { FloatingNav } from "@/components/portfolio/nav";
import { Manifesto } from "@/components/portfolio/manifesto";
import { Capabilities } from "@/components/portfolio/capabilities";
import { Work } from "@/components/portfolio/work";
import { Experience } from "@/components/portfolio/experience";
import { SkillsMarquee } from "@/components/portfolio/skills";
import { Education } from "@/components/portfolio/education";
import { Contact } from "@/components/portfolio/contact";
import { Footer } from "@/components/portfolio/footer";
import { CustomCursor } from "@/components/portfolio/cursor";
import { ScrollProgress } from "@/components/portfolio/scroll-progress";

export default function Home() {
  return (
    <main className="relative w-full overflow-x-hidden bg-canvas text-espresso">
      <ScrollProgress />
      <CustomCursor />
      <FloatingNav />

      <Hero />
      <Manifesto />
      <Capabilities />
      <Work />
      <Experience />
      <SkillsMarquee />
      <Education />
      <Contact />
      <Footer />
    </main>
  );
}
