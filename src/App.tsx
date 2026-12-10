import { MotionConfig } from "motion/react";

import {
  AboutSection,
  ContactSection,
  HeroSection,
  LabSection,
  ProjectsSection,
  SystemsConstellation,
  TopNav,
} from "./components";

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#05070A] text-[#E8ECEA]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-60 focus:bg-[#0FD759] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-[#05070A]"
        >
          Skip to main content
        </a>

        <TopNav />

        <main id="main-content">
          <HeroSection />
          <AboutSection />
          <ProjectsSection />
          <SystemsConstellation />
          <LabSection />
        </main>

        <ContactSection />
      </div>
    </MotionConfig>
  );
}
