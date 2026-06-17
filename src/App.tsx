import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import OrganicBackground from "./components/OrganicBackground";
import Header from "./components/Header";
import Hero from "./components/Hero";
import Services from "./components/Services";
import Testimonials from "./components/Testimonials";
import Gallery from "./components/Gallery";
import Contact from "./components/Contact";
import { NAV_SECTIONS, NavSection } from "./types";

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>(NAV_SECTIONS[0]);

  const handleSelectSection = (section: NavSection) => {
    setActiveSection(section);
  };

  return (
    <div id="beauty-studio-app-root" className="relative min-h-screen w-full bg-black text-white selection:bg-rose-500 selection:text-white">
      {/* Real-time organic retro wavy colorful background */}
      <OrganicBackground />

      {/* Floating Minimalist Header Navigation */}
      <Header 
        activeId={activeSection.id} 
        onSelectSection={handleSelectSection} 
      />

      {/* Main Screen Content with fluid page transitions */}
      <main className="relative z-10 w-full min-h-screen">
        <AnimatePresence mode="wait">
          {activeSection.id === "inicio" ? (
            <motion.div
              key="home-page"
              className="gpu-accelerated"
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: 20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <Hero onSelectSectionId={(id) => handleSelectSection(NAV_SECTIONS.find(s => s.id === id) || NAV_SECTIONS[0])} />
            </motion.div>
          ) : activeSection.id === "servicios" ? (
            <motion.div
              key="services-page"
              className="gpu-accelerated"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <Services onBackToHome={() => handleSelectSection(NAV_SECTIONS[0])} />
            </motion.div>
          ) : activeSection.id === "testimonios" ? (
            <motion.div
              key="testimonials-page"
              className="gpu-accelerated"
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -15 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <Testimonials onBackToHome={() => handleSelectSection(NAV_SECTIONS[0])} />
            </motion.div>
          ) : activeSection.id === "galeria" ? (
            <motion.div
              key="gallery-page"
              className="gpu-accelerated"
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -15 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <Gallery onBackToHome={() => handleSelectSection(NAV_SECTIONS[0])} />
            </motion.div>
          ) : activeSection.id === "contacto" ? (
            <motion.div
              key="contact-page"
              className="gpu-accelerated"
              initial={{ opacity: 0, scale: 0.98, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.98, y: -15 }}
              transition={{ duration: 0.35, ease: "easeOut" }}
            >
              <Contact onBackToHome={() => handleSelectSection(NAV_SECTIONS[0])} />
            </motion.div>
          ) : (
            // Fallback content in case other pending sections are selected in Phase 1
            <motion.div
              key="fallback-page"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="min-h-screen flex flex-col justify-center items-center px-6 text-center pt-24"
            >
              <div className="max-w-md bg-black/40 border border-white/10 p-8 rounded-3xl backdrop-blur-md">
                <h3 className="text-2xl font-serif font-bold mb-4">Apartado en Desarrollo</h3>
                <p className="text-xs text-white/75 leading-relaxed uppercase tracking-wider mb-6">
                  El apartado de "{activeSection.label}" se construirá paso a paso en las siguientes fases.
                </p>
                <button
                  onClick={() => handleSelectSection(NAV_SECTIONS[0])}
                  className="bg-white text-black px-6 py-3 rounded-full text-xs font-bold tracking-widest uppercase hover:bg-[#fe70a8] hover:text-white transition-colors duration-300 cursor-pointer"
                >
                  VOLVER A INICIO
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  );
}
