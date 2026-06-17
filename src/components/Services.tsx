import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  SERVICES_DATA, 
  ServiceCategory, 
  ServiceItem 
} from "../data/servicesData";
import { 
  Clock, 
  Sparkles, 
  Calendar, 
  RotateCcw, 
  CheckCircle2, 
  ChevronRight, 
  Heart,
  ShieldCheck
} from "lucide-react";

interface ServicesProps {
  onBackToHome: () => void;
}

export default function Services({ onBackToHome }: ServicesProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>(SERVICES_DATA[0].id);

  const activeCategory = SERVICES_DATA.find((c) => c.id === selectedCategory) || SERVICES_DATA[0];

  const handleBookingClick = (service: ServiceItem) => {
    const phoneNumber = "51924220130";
    const message = `Hola, estoy interesado en contratar el servicio de *${service.name}* (${service.subtitle || "servicio premium"}) - ${service.price}. Me gustaría conocer más detalles y agendar una cita.`;
    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodedMessage}`;
    window.open(whatsappUrl, "_blank");
  };

  // We group our staggered container animations
  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 100 } }
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-6 sm:px-8 z-10 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Page Title & Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-md mb-4 text-[#fe70a8]"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span className="text-[10px] tracking-[0.25em] font-bold uppercase">NUESTRO MENÚ EXCLUSIVO</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-wide mb-5"
          >
            Tratamientos & Servicios
          </motion.h2>
          
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm font-light text-white/75 tracking-wider leading-relaxed uppercase"
          >
            Fórmulas de autor y técnicas especializadas con un enfoque en la salud, la armonía y el minimalismo estético.
          </motion.p>
        </div>

        {/* Categories Tab Selector */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4 mb-16 max-w-4xl mx-auto">
          {SERVICES_DATA.map((category) => {
            const isSelected = selectedCategory === category.id;
            return (
              <motion.button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={`relative px-6 py-3.5 rounded-full text-xs font-semibold tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer focus:outline-none ${
                  isSelected 
                    ? "bg-white text-black font-extrabold shadow-xl" 
                    : "bg-black/40 border border-white/10 text-white/70 hover:text-white hover:border-white/30 backdrop-blur-[2.5px]"
                }`}
              >
                {category.name}
                {isSelected && (
                  <motion.div 
                    layoutId="activeCategoryDot"
                    className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#fe70a8] rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Dynamic Category Intro Text */}
        <motion.p 
          key={activeCategory.id + "-desc"}
          initial={{ opacity: 0, y: -5 }}
          animate={{ opacity: 0.9, y: 0 }}
          className="text-center text-xs sm:text-[13px] tracking-widest text-[#fe70a8] font-semibold mb-12 uppercase"
        >
          ✦ {activeCategory.description} ✦
        </motion.p>

        {/* Cards Grid Container */}
        <AnimatePresence mode="wait">
          <motion.div
            key={selectedCategory}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10 max-w-6xl mx-auto"
          >
            {activeCategory.items.map((service, index) => (
              <motion.div
                key={service.name}
                variants={itemVariants}
                whileHover={{ 
                  y: -6, 
                  borderColor: "rgba(254, 112, 168, 0.4)",
                  boxShadow: "0 20px 40px -15px rgba(254, 112, 168, 0.15)"
                }}
                className="bg-black/50 border border-white/10 p-6 sm:p-8 rounded-3xl backdrop-blur-md flex flex-col justify-between transition-all duration-300 relative group overflow-hidden"
              >
                {/* Visual Accent Glow on Hover */}
                <div className="absolute top-0 right-0 w-32 h-32 bg-[#fe70a8]/5 rounded-full blur-3xl pointer-events-none group-hover:bg-[#fe70a8]/10 transition-colors duration-500" />

                <div>
                  {/* Top Line Price and Title */}
                  <div className="flex justify-between items-start mb-4 gap-4">
                    <div>
                      <h3 className="text-xl sm:text-2xl font-serif font-bold text-white tracking-wide group-hover:text-[#fe70a8] transition-colors duration-300">
                        {service.name}
                      </h3>
                      {service.subtitle && (
                        <p className="text-[10px] sm:text-xs font-semibold tracking-widest text-white/50 uppercase mt-0.5">
                          {service.subtitle}
                        </p>
                      )}
                    </div>
                    <span className="text-lg sm:text-xl font-serif font-bold text-[#fe70a8] whitespace-nowrap bg-white/5 px-4 py-1.5 rounded-2xl border border-white/10">
                      {service.price}
                    </span>
                  </div>

                  {/* Body description */}
                  <p className="text-[13px] sm:text-sm text-white/75 font-light leading-relaxed mb-6 font-sans">
                    {service.description}
                  </p>

                  {/* Conditional specs (ProcedureTime, Duration / Benefits) */}
                  {(service.procedureTime || service.duration) && (
                    <div className="space-y-2 mb-6 border-t border-white/5 pt-4">
                      {service.procedureTime && (
                        <div className="flex items-center space-x-2 text-[11px] tracking-wider text-white/60">
                          <Clock className="w-3.5 h-3.5 text-[#fe70a8]" />
                          <span className="font-bold">PROCEDIMIENTO:</span>
                          <span className="font-light">{service.procedureTime}</span>
                        </div>
                      )}
                      {service.duration && (
                        <div className="flex items-center space-x-2 text-[11px] tracking-wider text-white/60">
                          <RotateCcw className="w-3.5 h-3.5 text-[#fe70a8]" />
                          <span className="font-bold">DURACIÓN EFECTO:</span>
                          <span className="font-light">{service.duration}</span>
                        </div>
                      )}
                    </div>
                  )}

                  {/* Facial Benefits loop */}
                  {service.benefits && (
                    <div className="space-y-2 mb-6 border-t border-white/5 pt-4">
                      <p className="text-[10px] tracking-widest font-extrabold text-[#fe70a8] uppercase mb-2">BENEFICIOS CELULARES</p>
                      {service.benefits.map((benefit, idx) => (
                        <div key={idx} className="flex items-start space-x-2 text-xs text-white/80">
                          <CheckCircle2 className="w-4 h-4 text-[#fe70a8] shrink-0 mt-0.5" />
                          <span className="font-light leading-relaxed">{benefit}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Book Action Button */}
                <button
                  onClick={() => handleBookingClick(service)}
                  className="w-full mt-4 flex items-center justify-center space-x-2 bg-gradient-to-r from-[#fe70a8] to-[#fe70a8] hover:shadow-lg hover:shadow-[#fe70a8]/30 text-white border border-[#fe70a8] py-3 rounded-full text-[11px] font-semibold tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer"
                >
                  <Calendar className="w-3.5 h-3.5" />
                  <span>PRE-RESERVAR SERVICIO</span>
                </button>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>


        {/* Dynamic button to scroll/redirect back to intro */}
        <div className="text-center mt-12">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center space-x-2 text-white/60 hover:text-white text-xs tracking-[0.25em] font-medium uppercase transition-colors cursor-pointer focus:outline-none"
          >
            <span>VALORAR OTROS DETALLES EN PORTADA</span>
            <ChevronRight className="w-3.5 h-3.5 rotate-180" />
          </button>
        </div>

      </div>
    </div>
  );
}
