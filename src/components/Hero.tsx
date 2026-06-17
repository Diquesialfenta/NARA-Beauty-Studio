import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowDown, Sparkles, MapPin, Feather, Heart, Star, ChevronRight } from "lucide-react";
import { NAV_SECTIONS, NavSection } from "../types";

interface HeroProps {
  onSelectSectionId?: (id: string) => void;
}

export default function Hero({ onSelectSectionId }: HeroProps) {
  const [activeTeaser, setActiveTeaser] = useState<string | null>(null);

  // High-fidelity details for a elegant presentation of the upcoming sections
  const teasers: Record<string, { title: string; desc: string; icon: any; list: string[] }> = {
    servicios: {
      title: "SERVICIOS PREMIUM",
      desc: "Tratamientos diseñados con fórmulas botánicas avanzadas y técnicas milenarias para realzar tu brillo natural.",
      icon: Feather,
      list: [
        "Cosmética Orgánica Avanzada",
        "Faciales Glow Personalizados",
        "Manicura & Pedicura Estilizada",
        "Terapia de Relajación Cráneo-Facial"
      ]
    },
    testimonios: {
      title: "HISTORIAS DE BIENESTAR",
      desc: "Nuestras clientas leales comparten su experiencia tras su paso por el oasis NARA.",
      icon: Star,
      list: [
        "«La atención al detalle es impecable. Sales renovada por dentro y por fuera.» — Elena R.",
        "«El ambiente es pura calma. Los tratamientos faciales son increíbles.» — Marta S."
      ]
    },
    galeria: {
      title: "EL ESTUDIO",
      desc: "Un recorrido visual por nuestro espacio minimalista y cálido acondicionado para tu confort.",
      icon: Sparkles,
      list: [
        "Cabinas de Estética Privadas",
        "La Estación Orgánica de Color",
        "Aromaterapia Relax Integrada"
      ]
    },
    contacto: {
      title: "CITA & ENCUÉNTRANOS",
      desc: "Nuestros horarios, ubicación exacta en el Edificio Nasya y canales de atención directa y reservas.",
      icon: MapPin,
      list: [
        "Atención de Lunes a Sábado",
        "Oficina Privada en Yanahuara",
        "Reserba Directa WhatsApp"
      ]
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col justify-between pt-24 pb-12 px-6 sm:px-8 z-10 overflow-hidden">
      {/* Spacer to align center logo */}
      <span className="hidden sm:block h-8" />

      {/* Main Center Branding & Copy */}
      <div className="flex-1 flex flex-col justify-center items-center text-center max-w-4xl mx-auto my-12">
        <div className="flex flex-col items-center select-none">
          {/* Split-letter luxury fluid wave animation for NARA */}
          <div className="flex items-center space-x-1 xs:space-x-2 md:space-x-3 overflow-hidden select-none">
            {["N", "A", "R", "A"].map((char, index) => (
              <motion.span
                key={index}
                className="font-serif text-5xl xs:text-6xl sm:text-9xl md:text-[11.5rem] font-bold text-white leading-none select-none drop-shadow-xl inline-block"
                initial={{ opacity: 0, y: 100, rotate: index % 2 === 0 ? -15 : 15 }}
                animate={{ 
                  opacity: 1, 
                  y: [0, -10, 0, 10, 0], 
                  rotate: [0, index % 2 === 0 ? 3 : -3, 0, index % 2 === 0 ? -3 : 3, 0]
                }}
                whileHover={{ 
                  scale: 1.12, 
                  color: "#fe70a8", 
                  filter: "drop-shadow(0px 10px 20px rgba(254,112,168,0.4))" 
                }}
                transition={{
                  y: {
                    duration: 6,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.45
                  },
                  rotate: {
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                    delay: index * 0.3
                  },
                  default: {
                    type: "spring",
                    stiffness: 120,
                    damping: 10,
                  }
                }}
              >
                {char}
              </motion.span>
            ))}
          </div>
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, duration: 1.2, type: "spring" }}
            className="text-[11px] sm:text-xs md:text-sm text-white/95 font-sans font-semibold tracking-[0.6em] mt-4 sm:mt-5 pl-[0.6em] select-none text-center"
          >
            BEAUTY STUDIO
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ 
              opacity: [0.6, 1, 0.6], 
              scale: [0.98, 1.02, 0.98] 
            }}
            transition={{ 
              opacity: { duration: 4, repeat: Infinity, ease: "easeInOut" },
              scale: { duration: 6, repeat: Infinity, ease: "easeInOut" }
            }}
            className="text-[10px] xs:text-xs sm:text-sm font-semibold tracking-[0.15em] sm:tracking-[0.25em] text-[#fe70a8] max-w-sm uppercase mt-8 sm:mt-14 mb-3 flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
            <span>TU OASIS DE AUTOCUIDADO</span>
            <Sparkles className="w-3.5 h-3.5 animate-spin" style={{ animationDuration: '6s' }} />
          </motion.p>

          <motion.div 
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="w-16 h-[1.5px] bg-gradient-to-r from-transparent via-[#fe70a8] to-transparent mb-6" 
          />

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1, duration: 0.9 }}
            className="text-xs sm:text-base md:text-lg text-white/90 max-w-xl leading-relaxed font-sans font-light tracking-wide px-4"
          >
            Un concepto de belleza limpio, minimalista y consciente que celebra tu belleza individual a través de tratamientos de vanguardia.
          </motion.p>
        </div>

        {/* Dynamic interactive teasers to preview next sections */}
        <motion.div 
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.2, duration: 0.8 }}
          className="grid grid-cols-1 xs:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 w-full max-w-4xl mt-10 sm:mt-14 px-4 sm:px-6"
        >
          {Object.entries(teasers).map(([key, item], idx) => {
            const IconComponent = item.icon;
            const isDirectLink = true;
            return (
              <motion.button
                key={key}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 1.2 + idx * 0.1, type: "spring", stiffness: 100 }}
                onClick={() => {
                  if (isDirectLink) {
                    if (onSelectSectionId) onSelectSectionId(key);
                  } else {
                    setActiveTeaser(activeTeaser === key ? null : key);
                  }
                }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                className={`group flex items-center justify-between p-3.5 sm:p-4.5 rounded-2xl border transition-all duration-300 text-left focus:outline-none cursor-pointer ${
                  activeTeaser === key
                    ? "bg-white border-white text-black shadow-2xl shadow-rose-500/10"
                    : "bg-black/20 border-white/10 hover:border-white/30 text-white backdrop-blur-[2px]"
                }`}
              >
                <div className="flex items-center space-x-3.5">
                  <div className={`p-2 rounded-xl transition-colors duration-300 ${
                    activeTeaser === key 
                      ? "bg-red-500/15 text-red-500" 
                      : "bg-white/10 text-[#fe70a8] group-hover:bg-white/20"
                  }`}>
                    <IconComponent className="w-4.5 h-4.5" />
                  </div>
                  <span className="text-[10px] sm:text-[11px] tracking-[0.15em] sm:tracking-[0.25em] font-bold uppercase">{key}</span>
                </div>
                <ChevronRight className={`w-4 h-4 transition-transform duration-300 ${
                  activeTeaser === key ? "rotate-90 text-black animate-pulse" : "text-white/40 group-hover:translate-x-1"
                }`} />
              </motion.button>
            );
          })}
        </motion.div>

        {/* Teaser expansion card */}
        <AnimatePresence>
          {activeTeaser && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -10 }}
              animate={{ opacity: 1, height: "auto", y: 0 }}
              exit={{ opacity: 0, height: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="w-full max-w-2xl mt-4 px-4 overflow-hidden"
            >
              <div className="bg-white text-black p-6 rounded-2xl shadow-xl text-left">
                <div className="flex items-center space-x-2 text-rose-500 mb-2">
                  <Sparkles className="w-4 h-4" />
                  <span className="text-[10px] font-bold tracking-widest uppercase">Estructura del Apartado</span>
                </div>
                <h3 className="text-xl font-serif font-bold tracking-wide text-zinc-900 mb-2">
                  {teasers[activeTeaser].title}
                </h3>
                <p className="text-xs text-zinc-600 leading-relaxed mb-4">
                  {teasers[activeTeaser].desc}
                </p>
                <div className="space-y-2">
                  {teasers[activeTeaser].list.map((line, idx) => (
                    <div key={idx} className="flex items-start space-x-2.5">
                      <div className="h-1.5 w-1.5 rounded-full bg-rose-500 mt-1.5 shrink-0" />
                      <span className="text-xs text-zinc-800 leading-relaxed font-sans">{line}</span>
                    </div>
                  ))}
                </div>
                <div className="mt-5 pt-4 border-t border-zinc-100 flex items-center justify-between text-[11px] text-zinc-400 font-medium">
                  <span>Estudio NARA</span>
                  <span className="text-rose-500 font-semibold uppercase font-sans">RESERVAR CITA PREVIA</span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Footer Details / Sección inferior */}
      <div className="w-full max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between pt-8 border-t border-white/10 text-[10px] sm:text-xs text-white/50 tracking-widest font-sans mt-8">
        <div className="flex items-center space-x-2 mb-4 sm:mb-0">
          <MapPin className="w-3.5 h-3.5 text-[#fe70a8]" />
          <span>AREQUIPA, PERÚ</span>
        </div>
        
        <div className="flex items-center space-x-4 mb-4 sm:mb-0">
          <a href="https://www.instagram.com/narabs.pe/" target="_blank" rel="noopener noreferrer" className="hover:text-[#fe70a8] transition-colors cursor-pointer">INSTAGRAM</a>
          <span>•</span>
          <a href="https://www.facebook.com/search/top?q=Nara%20Beauty%20Studio" target="_blank" rel="noopener noreferrer" className="hover:text-[#fe70a8] transition-colors cursor-pointer">FACEBOOK</a>
        </div>

        <div className="flex items-center space-x-1">
          <Heart className="w-3 h-3 text-[#fe70a8] fill-[#fe70a8]" />
          <span>BELLEZA CONSCIENTE</span>
        </div>
      </div>
    </section>
  );
}
