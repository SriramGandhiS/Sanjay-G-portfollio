import { useState } from "react";
import { LoadingScreen } from "./components/LoadingScreen";
import { Hero } from "./components/Hero";
import { AboutMe } from "./components/AboutMe";
import { ExperienceSection } from "./components/ExperienceSection";
import { SkillsSection } from "./components/SkillsSection";
import { SelectedWorks } from "./components/SelectedWorks";
import { CertificationsSection } from "./components/CertificationsSection";
import { Stats } from "./components/Stats";
import { ContactFooter } from "./components/ContactFooter";
import { AnimatePresence } from "framer-motion";

export default function App() {
  const [isLoading, setIsLoading] = useState(true);

  return (
    <div className="bg-bg text-text-primary font-body antialiased selection:bg-[#4E85BF] selection:text-white min-h-screen">
      <AnimatePresence>
        {isLoading && <LoadingScreen onComplete={() => setIsLoading(false)} />}
      </AnimatePresence>

      <main>
        <Hero />
        <AboutMe />
        <ExperienceSection />
        <SkillsSection />
        <SelectedWorks />
        <CertificationsSection />
        <Stats />
        <ContactFooter />
      </main>
    </div>
  );
}
