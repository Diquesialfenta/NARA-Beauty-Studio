import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Menu, X, Calendar, ArrowRight, Sparkles, AlertCircle } from "lucide-react";
import { NAV_SECTIONS, NavSection } from "../types";

interface HeaderProps {
  onSelectSection: (section: NavSection) => void;
  activeId: string;
}

export default function Header({ onSelectSection, activeId }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [notification, setNotification] = useState<string | null>(null);

  const handleNavClick = (section: NavSection) => {
    setIsOpen(false);
    onSelectSection(section);
  };

  return (
    <>
      <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300 bg-gradient-to-b from-black/60 to-transparent backdrop-blur-[2px]">
        <div className="max-w-7xl mx-auto px-6 sm:px-8 h-24 flex items-center justify-between">
          
          {/* Logo Brand / Izquierda */}
          <button 
            onClick={() => handleNavClick(NAV_SECTIONS[0])}
            className="flex flex-col items-start focus:outline-none group text-left cursor-pointer"
          >
            <span className="font-serif text-3xl font-semibold tracking-wider text-white transition-all group-hover:scale-105 duration-300">
              NARA
            </span>
            <span className="font-sans text-[9px] tracking-[0.35em] text-white/80 font-medium">
              BEAUTY STUDIO
            </span>
          </button>

          {/* Nav Links / Centro-Derecha (Desktop) */}
          <nav className="hidden md:flex items-center space-x-8 lg:space-x-12">
            {NAV_SECTIONS.map((section) => (
              <button
                key={section.id}
                onClick={() => handleNavClick(section)}
                className={`relative py-2 text-xs tracking-[0.2em] font-medium transition-all duration-300 cursor-pointer focus:outline-none ${
                  activeId === section.id 
                    ? "text-white font-semibold" 
                    : "text-white/60 hover:text-white"
                }`}
              >
                {section.label}
                {activeId === section.id && (
                  <motion.div 
                    layoutId="activeUnderline"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-white rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            ))}
          </nav>

          {/* CTA Reservas / Derecha */}
          <div className="hidden md:flex items-center">
            <button 
              onClick={() => handleNavClick(NAV_SECTIONS.find(s => s.id === "contacto") || NAV_SECTIONS[4])}
              className="group flex items-center space-x-2 bg-white text-black hover:bg-[#fe70a8] hover:text-white px-5 py-2.5 rounded-full text-xs font-semibold tracking-[0.15em] transition-all duration-300 shadow-lg cursor-pointer transform hover:translate-y-[-1px]"
            >
              <Calendar className="w-3.5 h-3.5" />
              <span>RESERVAR CITA</span>
            </button>
          </div>

          {/* Mobile Menu Trigger */}
          <button 
            onClick={() => setIsOpen(!isOpen)}
            className="md:hidden text-white p-2 focus:outline-none cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-black/95 backdrop-blur-xl md:hidden pt-28 px-6 flex flex-col justify-between pb-12"
          >
            <div className="flex flex-col space-y-6">
              {NAV_SECTIONS.map((section, idx) => (
                <motion.button
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: idx * 0.05 }}
                  key={section.id}
                  onClick={() => handleNavClick(section)}
                  className={`text-left text-lg tracking-[0.25em] font-medium py-2 focus:outline-none cursor-pointer ${
                    activeId === section.id ? "text-[#fe70a8]" : "text-white"
                  }`}
                >
                  {section.label}
                </motion.button>
              ))}
            </div>

            <div className="flex flex-col space-y-4">
              <button 
                onClick={() => handleNavClick(NAV_SECTIONS.find(s => s.id === "contacto") || NAV_SECTIONS[4])}
                className="w-full flex items-center justify-center space-x-2 bg-white text-black py-3.5 rounded-full text-xs font-bold tracking-[0.2em] hover:bg-[#fe70a8] hover:text-white transition-all cursor-pointer"
              >
                <Calendar className="w-4 h-4" />
                <span>AGENDAR CITA</span>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Modern Notification Drawer for Phase Guidance */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 w-[90%] max-w-md bg-black/90 border border-white/10 backdrop-blur-lg rounded-2xl p-4 shadow-2xl flex items-start space-x-3.5"
          >
            <div className="bg-[#fe70a8]/20 p-2 rounded-lg text-[#fe70a8] shrink-0 mt-0.5">
              <Sparkles className="w-5 h-5 animate-pulse" />
            </div>
            <div className="flex-1 min-w-0">
              <h4 className="text-xs font-bold text-white tracking-widest uppercase mb-1">MÉTODO PLANIFICADO</h4>
              <p className="text-xs text-white/80 leading-relaxed font-sans">{notification}</p>
            </div>
            <button 
              onClick={() => setNotification(null)}
              className="text-white/40 hover:text-white text-sm focus:outline-none cursor-pointer px-1"
            >
              ✕
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
