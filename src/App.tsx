import { MotionConfig } from "framer-motion";
import { AboutSection } from "./components/AboutSection";
import { ContactSection } from "./components/ContactSection";
import { CursorSpotlight } from "./components/CursorSpotlight";
import { FloatingParticles } from "./components/FloatingParticles";
import { HeroIntro } from "./components/HeroIntro";
import { Navbar } from "./components/Navbar";
import { OpenSourceSection } from "./components/OpenSourceSection";
import { ProjectsSection } from "./components/ProjectsSection";
import { QaJourneySection } from "./components/QaJourneySection";
import { SkillsSection } from "./components/SkillsSection";

export function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="relative min-h-screen bg-[#050505] text-white">
        {/* Background floating particles & neon lime cursor spotlight */}
        <FloatingParticles />
        <CursorSpotlight />
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-10 noise-layer opacity-[0.03]"
        />

        {/* Fixed architectural top navigation */}
        <Navbar />

        {/* Continuous vertical scrolling sections */}
        <main className="relative z-20">
          <HeroIntro />
          <AboutSection />
          <SkillsSection />
          <ProjectsSection />
          <OpenSourceSection />
          <QaJourneySection />
          <ContactSection />
        </main>
      </div>
    </MotionConfig>
  );
}

export default App;
