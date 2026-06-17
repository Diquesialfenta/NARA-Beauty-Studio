import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Instagram, 
  Facebook, 
  ChevronRight,
  Send,
  Sparkles,
  Check,
  Calendar,
  MessageCircle,
  ShieldCheck
} from "lucide-react";

interface ContactProps {
  onBackToHome: () => void;
}

export default function Contact({ onBackToHome }: ContactProps) {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    nombre: "",
    telefono: "",
    servicio: "Selecciona un servicio",
    mensaje: ""
  });
  const [isStudioOpen, setIsStudioOpen] = useState(false);
  const [studioStatusMessage, setStudioStatusMessage] = useState("");

  const schedule = [
    { day: "Lunes", hours: "8:30 a. m. – 7:00 p. m." },
    { day: "Martes", hours: "8:30 a. m. – 7:00 p. m." },
    { day: "Miércoles", hours: "8:30 a. m. – 7:00 p. m." },
    { day: "Jueves", hours: "8:30 a. m. – 7:00 p. m." },
    { day: "Viernes", hours: "8:30 a. m. – 7:00 p. m." },
    { day: "Sábado", hours: "9:00 a. m. – 5:00 p. m." },
    { day: "Domingo", hours: "Cerrado" }
  ];

  // Dynamic studio open/closed status indicator (Arequipa is UTC-5)
  useEffect(() => {
    const checkStatus = () => {
      // Get current date/time on the client side
      const now = new Date();
      
      // Calculate Peru Time (UTC-5): Peru does not observe Daylight Saving Time.
      // We can use Intl to convert to Peru timezone
      try {
        const peruFormatter = new Intl.DateTimeFormat("en-US", {
          timeZone: "America/Lima",
          hour: "numeric",
          minute: "numeric",
          hour12: false,
          weekday: "long"
        });
        
        const parts = peruFormatter.formatToParts(now);
        const dayPart = parts.find(p => p.type === "weekday")?.value || "";
        const hourPart = parts.find(p => p.type === "hour")?.value || "0";
        const minPart = parts.find(p => p.type === "minute")?.value || "0";

        const hour = parseInt(hourPart, 10);
        const minutes = parseInt(minPart, 10);
        const totalMinutesCurrent = hour * 60 + minutes;

        // Convert weekday to standard Spanish
        const dayLower = dayPart.toLowerCase();
        let isOpenNow = false;
        let statusMsg = "";

        if (dayLower.includes("sunday")) {
          isOpenNow = false;
          statusMsg = "Cerrado hoy por descanso";
        } else if (dayLower.includes("saturday")) {
          const start = 9 * 60; // 9:00 AM
          const end = 17 * 60;  // 5:00 PM
          if (totalMinutesCurrent >= start && totalMinutesCurrent < end) {
            isOpenNow = true;
            statusMsg = `Abierto ahora • Cierra a las 5:00 p. m.`;
          } else {
            isOpenNow = false;
            statusMsg = "Cerrado • Sábados de 9:00 a. m. a 5:00 p. m.";
          }
        } else {
          // Mon - Fri
          const start = 8 * 60 + 30; // 8:30 AM
          const end = 19 * 60;       // 7:00 PM
          if (totalMinutesCurrent >= start && totalMinutesCurrent < end) {
            isOpenNow = true;
            statusMsg = `Abierto ahora • Cierra a las 7:00 p. m.`;
          } else {
            isOpenNow = false;
            statusMsg = "Cerrado • Lunes a Viernes de 8:30 a. m. a 7:00 p. m.";
          }
        }

        setIsStudioOpen(isOpenNow);
        setStudioStatusMessage(statusMsg);
      } catch (err) {
        // Fallback status
        setIsStudioOpen(true);
        setStudioStatusMessage("Abierto hoy • Consulta nuestro horario de atención");
      }
    };

    checkStatus();
    const interval = setInterval(checkStatus, 30000);
    return () => clearInterval(interval);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => {
      setFormSubmitted(false);
      setFormData({ nombre: "", telefono: "", servicio: "Selecciona un servicio", mensaje: "" });
    }, 4000);
  };

  const handleWhatsappRedirect = () => {
    // Elegant redirect to WhatsApp using user provided number 924 220 130
    const cleanPhone = "51924220130";
    const customMessage = `Hola Nara Beauty Studio, me gustaría agendar una cita previa para un tratamiento.`;
    const url = `https://wa.me/${cleanPhone}?text=${encodeURIComponent(customMessage)}`;
    window.open(url, "_blank");
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-6 sm:px-8 z-10 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Title and stats summary box */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-md mb-4 text-[#fe70a8]"
          >
            <Calendar className="w-3.5 h-3.5" />
            <span className="text-[10px] tracking-[0.25em] font-bold uppercase">RESERVAR CITA & CONTACTAR</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-wide mb-5"
          >
            Planifica Tu Visita de Mirada
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm font-light text-white/70 tracking-widest uppercase max-w-xl mx-auto leading-relaxed"
          >
            Estamos ubicados en la zona más exclusiva de Yanahuara. Agenda con anticipación para darte la atención detallada que mereces.
          </motion.p>
        </div>

        {/* Info Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 sm:gap-12 max-w-7xl mx-auto">
          
          {/* Left panel: Direct info cards & socials (Cols 5) */}
          <div className="lg:col-span-5 flex flex-col space-y-6">
            
            {/* Real-time open/closed alert */}
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-black/45 border border-white/10 p-6 rounded-3xl backdrop-blur-md flex items-center justify-between gpu-accelerated"
            >
              <div className="flex items-center space-x-4">
                <div className="relative flex h-3 w-3">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isStudioOpen ? "bg-emerald-400" : "bg-zinc-500"}`}></span>
                  <span className={`relative inline-flex rounded-full h-3 w-3 ${isStudioOpen ? "bg-emerald-500" : "bg-zinc-600"}`}></span>
                </div>
                <div>
                  <h4 className="text-xs font-bold uppercase tracking-wider text-white">Nara Beauty Studio</h4>
                  <p className="text-xs text-white/60 mt-0.5">{studioStatusMessage}</p>
                </div>
              </div>
              <span className="text-[10px] font-mono tracking-wider text-[#fe70a8] uppercase bg-white/5 px-2.5 py-1 rounded">
                Arequipa, PE
              </span>
            </motion.div>

            {/* Quick action: Resérvanos en WhatsApp */}
            <motion.button
              whileHover={{ scale: 1.02, y: -2 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleWhatsappRedirect}
              className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold p-5 rounded-3xl flex items-center justify-between shadow-lg shadow-emerald-500/10 cursor-pointer focus:outline-none transition-colors"
            >
              <div className="flex items-center space-x-3.5">
                <div className="p-2 bg-white/15 rounded-2xl">
                  <MessageCircle className="w-5 h-5 fill-white text-emerald-500" />
                </div>
                <div className="text-left">
                  <span className="block text-[11px] tracking-widest font-black uppercase text-white/95">RESERVA INMEDIATA</span>
                  <span className="block text-xs font-normal text-white/80">Escríbenos directamente a WhatsApp</span>
                </div>
              </div>
              <ChevronRight className="w-5 h-5 opacity-80" />
            </motion.button>

            {/* Structured contact info list */}
            <div className="bg-black/45 border border-white/10 p-8 rounded-3xl backdrop-blur-md space-y-7 flex-1">
              <h3 className="text-lg font-serif font-bold text-white tracking-wide border-b border-white/5 pb-4">
                Información de contacto
              </h3>

              <div className="space-y-6">
                {/* TELEFONO */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-[#fe70a8] shrink-0">
                    <Phone className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold tracking-widest text-[#fe70a8] uppercase">Teléfono Móvil</span>
                    <a href="tel:924220130" className="text-[15px] font-medium text-white hover:text-rose-400 transition-colors mt-1 block">
                      +51 924 220 130
                    </a>
                  </div>
                </div>

                {/* GMAIL */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-[#fe70a8] shrink-0">
                    <Mail className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold tracking-widest text-[#fe70a8] uppercase">Correo Electrónico</span>
                    <a href="mailto:narabsperu@gmail.com" className="text-[15px] font-medium text-white hover:text-rose-400 transition-colors mt-1 block break-all">
                      narabsperu@gmail.com
                    </a>
                  </div>
                </div>

                {/* DIRECCION */}
                <div className="flex items-start space-x-4">
                  <div className="w-10 h-10 rounded-2xl bg-white/5 flex items-center justify-center text-[#fe70a8] shrink-0">
                    <MapPin className="w-4.5 h-4.5" />
                  </div>
                  <div>
                    <span className="block text-[10px] font-bold tracking-widest text-[#fe70a8] uppercase">Dirección Física</span>
                    <p className="text-[13px] text-white/80 font-light mt-1 leading-relaxed">
                      Edificio Nasya, II, Oficina, Av. Ejército 413, Yanahuara 04017
                    </p>
                    <span className="text-[10px] text-[#fe70a8] font-bold tracking-wider mt-1 block">
                      Arequipa, Perú
                    </span>
                  </div>
                </div>
              </div>

              {/* Social links */}
              <div className="pt-6 border-t border-white/5 mt-8">
                <span className="block text-[10px] font-bold tracking-widest text-zinc-500 uppercase mb-4">
                  Síguenos en Redes Sociales
                </span>
                
                <div className="flex items-center space-x-3">
                  <a 
                    href="https://www.instagram.com/narabs.pe/" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-white/5 hover:bg-[#fe70a8]/10 hover:text-[#fe70a8] border border-white/5 hover:border-[#fe70a8]/35 p-3 rounded-2xl flex items-center justify-center space-x-2 text-xs font-bold tracking-wider uppercase transition-all"
                  >
                    <Instagram className="w-4 h-4" />
                    <span>Instagram</span>
                  </a>

                  <a 
                    href="https://www.facebook.com/search/top?q=Nara%20Beauty%20Studio" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="flex-1 bg-white/5 hover:bg-[#fe70a8]/10 hover:text-[#fe70a8] border border-white/5 hover:border-[#fe70a8]/35 p-3 rounded-2xl flex items-center justify-center space-x-2 text-xs font-bold tracking-wider uppercase transition-all"
                  >
                    <Facebook className="w-4 h-4" />
                    <span>Facebook</span>
                  </a>
                </div>
              </div>

            </div>
          </div>

          {/* Center-Right panel: Hours & interactive Styled interactive mock/map (Cols 7) */}
          <div className="lg:col-span-7 flex flex-col space-y-6">
            
            {/* Schedule Section */}
            <div className="bg-black/45 border border-white/10 p-8 rounded-3xl backdrop-blur-md">
              <div className="flex items-center space-x-3 mb-6 border-b border-white/5 pb-4">
                <Clock className="w-5 h-5 text-[#fe70a8]" />
                <h3 className="text-lg font-serif font-bold text-white tracking-wide">
                  Horarios de Atención
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {schedule.map((item, index) => {
                  const todayName = new Date().toLocaleDateString("es-ES", { weekday: "long" }).toLowerCase();
                  const isToday = todayName.includes(item.day.toLowerCase().slice(0, 4));

                  return (
                    <div 
                      key={index}
                      className={`p-3.5 rounded-2xl flex items-center justify-between border transition-all ${
                        isToday 
                          ? "bg-white/5 border-[#fe70a8] text-white shadow-md" 
                          : "bg-transparent border-white/5 text-white/70"
                      }`}
                    >
                      <div className="flex items-center space-x-2.5">
                        {isToday && <span className="w-1.5 h-1.5 rounded-full bg-[#fe70a8] animate-pulse" />}
                        <span className={`text-xs font-bold tracking-wider uppercase ${isToday ? "text-[#fe70a8]" : ""}`}>
                          {item.day}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-right">{item.hours}</span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Interactive map location mockup & real map card */}
            <div className="bg-black/45 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md flex flex-col">
              
              {/* Header */}
              <div className="p-6 border-b border-white/5 flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <MapPin className="w-5 h-5 text-[#fe70a8]" />
                  <h4 className="text-sm font-bold text-white tracking-wider uppercase">
                    Nuestra Ubicación del Estudio
                  </h4>
                </div>
                <span className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase bg-emerald-500/10 px-2.5 py-1 rounded">
                  Edificio Nasya II
                </span>
              </div>

              {/* Styled Maps iframe */}
              <div className="relative aspect-[16/9] w-full bg-zinc-950">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3824.588827725916!2d-71.5437882!3d-16.3952174!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x91424b455589a19d%3A0xc8aad5dc702442b7!2sNARA%20Beauty%20Studio!5e0!3m2!1ses-419!2spe!4v1718663800000!5m2!1ses-419!2spe" 
                  width="100%" 
                  height="100%" 
                  style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) grayscale(40%) contrast(110%)" }} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="NARA Beauty Studio Ubicación en Arequipa"
                />
              </div>

              {/* Bottom detail text */}
              <div className="p-5 bg-white/5 flex items-center justify-between text-xs text-white/70">
                <div className="flex items-center space-x-2 text-zinc-400">
                  <ShieldCheck className="w-4 h-4 text-[#fe70a8]" />
                  <span>Seguridad 24h, estacionamiento directo disponible.</span>
                </div>
                
                <button 
                  onClick={() => window.open("https://www.google.com/maps/place/NARA+Beauty+Studio/data=!4m2!3m1!1s0x0:0xc8aad5dc702442b7?sa=X&ved=1t:2428&ictx=111", "_blank")}
                  className="text-xs font-bold text-[#fe70a8] hover:text-white transition-all uppercase tracking-wider pl-4"
                >
                  Abrir enlace de MAPS
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* Back Link */}
        <div className="text-center mt-20">
          <button
            onClick={onBackToHome}
            className="inline-flex items-center space-x-2 text-white/60 hover:text-white text-xs tracking-[0.25em] font-medium uppercase transition-colors cursor-pointer focus:outline-none"
          >
            <span>REGRESAR A PORTADA PRINCIPAL</span>
            <ChevronRight className="w-3.5 h-3.5 rotate-180" />
          </button>
        </div>

      </div>
    </div>
  );
}
