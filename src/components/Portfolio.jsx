"use client";

import { useState, useEffect } from "react";
import { ArrowUp } from "lucide-react";
import { Navigation } from "./common/Navigation";
import { Footer } from "./common/Footer";
import { HeroSection } from "./sections/HeroSection";
import { AboutSection } from "./sections/AboutSection";
import { FamilySection } from "./sections/FamilySection";
import { ExperienceSection } from "./sections/ExperienceSection";
// import { PreferencesSection } from "./sections/PreferencesSection";
import { ContactSection } from "./sections/ContactSection";
import { Button } from "./ui/Button";
import { useScrollAnimation } from "../hooks/useScrollAnimation";

export default function Portfolio() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const { scrollY, scrollToTop } = useScrollAnimation();

  useEffect(() => {
    setShowScrollTop(scrollY > 400);
  }, [scrollY]);

  return (
    <div className="min-h-screen bg-light">
      {/* Navigation */}
      <Navigation />

      {/* Main Content */}
      <main>
        <HeroSection />
        <AboutSection />

        <ExperienceSection />
        <FamilySection />
        {/* <PreferencesSection /> */}
        <ContactSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Scroll to Top Button */}
      {showScrollTop && (
        <Button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 z-40 w-12 h-12 rounded-full p-0 shadow-lg hover:shadow-xl transition-all duration-300"
          aria-label="Scroll to top"
        >
          <ArrowUp className="w-5 h-5" />
        </Button>
      )}

      {/* Loading Animation for Better UX */}
      <div
        id="loading-overlay"
        className="fixed inset-0 bg-white z-50 flex items-center justify-center opacity-0 pointer-events-none transition-opacity duration-500"
      >
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-primary-200 border-t-primary-600 rounded-full animate-spin mb-4"></div>
          <p className="text-gray-600">Loading Hiren's Portfolio...</p>
        </div>
      </div>
    </div>
  );
}
