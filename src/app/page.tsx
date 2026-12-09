import { Navbar } from "@/components/portfolio/Navbar";
import { Hero } from "@/components/portfolio/Hero";
import { Marquee } from "@/components/portfolio/Marquee";
import { ProjectsSection } from "@/components/portfolio/ProjectsSection";
import { ExpertiseSection } from "@/components/portfolio/ExpertiseSection";
import { JourneySection } from "@/components/portfolio/JourneySection";
import { PhotoSection } from "@/components/portfolio/PhotoSection";
import { CTA } from "@/components/portfolio/CTA";
import { Footer } from "@/components/portfolio/Footer";

export default function Home() {
  return (
    <div className="min-h-screen bg-ink text-cream">
      <Navbar />
      <main>
        <Hero />
        <Marquee />
        <ProjectsSection />
        <ExpertiseSection />
        <JourneySection />
        <PhotoSection />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
