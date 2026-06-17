import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Star, 
  Sparkles, 
  Heart, 
  MessageCircle, 
  User, 
  Check, 
  Award, 
  ThumbsUp,
  MapPin,
  ChevronRight
} from "lucide-react";

interface TestimonialItem {
  id: number;
  name: string;
  source: string;
  role?: string;
  time: string;
  reviewCount?: string;
  photoCount?: string;
  rating: number;
  text: string;
  likes?: number;
  tag: "general" | "pestañas" | "cejas";
}

interface TestimonialsProps {
  onBackToHome: () => void;
}

const TESTIMONIALS_DATA: TestimonialItem[] = [
  {
    id: 1,
    name: "Ana Sofia Zavala Basurco",
    source: "Opinión de Google",
    role: "Cliente Fiel",
    time: "Hace 4 meses",
    reviewCount: "3 opiniones",
    photoCount: "1 foto",
    rating: 5,
    text: "Excelente lugar y atención. El personal es muy muy amable y organizado a la hora de generar una cita. Yo me hago extensiones hace años con ellos y me encanta la técnica y me duran un montón!! 100% recomendado",
    likes: 1,
    tag: "pestañas"
  },
  {
    id: 2,
    name: "Jimena Brendalí Añazco Peralta",
    source: "Opinión de Google",
    role: "Cliente Premium",
    time: "Hace un año",
    reviewCount: "1 opinión",
    photoCount: "3 fotos",
    rating: 5,
    text: "La atención en Nara Beauty Studio es excelente. Desde que llegas te hacen sentir cómoda y bien recibida. El ambiente es muy agradable y relajante. Me encantó cómo trabajaron mis pestañas, las diseñaron de acuerdo a mis facciones y quedaron hermosas. ¡Súper recomendado!",
    tag: "pestañas"
  },
  {
    id: 3,
    name: "Sayuri Arroyo Mendoza",
    source: "Opinión de Google",
    role: "Cliente Satisfecha",
    time: "Hace un año",
    reviewCount: "1 opinión",
    photoCount: "1 foto",
    rating: 5,
    text: "Me fui a realizar unas extensiones de pestañas, me sorprendió bastante lo detallistas que son para que el trabajo salga increíble, estoy encantada por cómo me quedaron . Lo recomiendo muchísimo!",
    likes: 1,
    tag: "pestañas"
  },
  {
    id: 4,
    name: "Andrea Daniela Guzman Fuentes",
    source: "Opinión de Google",
    time: "Hace un año",
    reviewCount: "1 opinión",
    rating: 5,
    text: "100% recomendado. Desde el lugar (súper lindo, limpio, organizado), la atención increíble y el resultado. Amé todo.",
    tag: "general"
  },
  {
    id: 5,
    name: "Nicole Lopez",
    source: "Opinión de Google",
    time: "Hace un año",
    reviewCount: "2 opiniones",
    rating: 5,
    text: "Hoy fui, me encantó los resultados y la atención.",
    tag: "general"
  },
  {
    id: 6,
    name: "Karen Palma",
    source: "Opinión de Google",
    time: "Hace 8 meses",
    reviewCount: "5 opiniones",
    photoCount: "1 foto",
    rating: 5,
    text: "Me encantó el servicio!",
    tag: "general"
  },
  {
    id: 7,
    name: "Bruna Lima",
    source: "Opinión de Google",
    role: "Local Guide",
    time: "Hace un año",
    reviewCount: "252 opiniones",
    photoCount: "1112 fotos",
    rating: 5,
    text: "Un lugar pequeño y encantador. Fui por impulso ya que no había reseñas. Está cerca del centro de la ciudad, pero dentro de la torre comercial Nasya 2. ¡Me gustó! Servicio rápido, personal amable y buen precio. ¡Pagué S/ 30,00 por un diseño básico de cejas!",
    tag: "cejas"
  }
];

export default function Testimonials({ onBackToHome }: TestimonialsProps) {
  const [filter, setFilter] = useState<"todos" | "pestañas" | "cejas" | "general">("todos");
  const [likedIds, setLikedIds] = useState<number[]>([]);

  const handleLike = (id: number) => {
    if (likedIds.includes(id)) {
      setLikedIds(likedIds.filter((item) => item !== id));
    } else {
      setLikedIds([...likedIds, id]);
    }
  };

  const filteredTestimonials = TESTIMONIALS_DATA.filter((item) => {
    if (filter === "todos") return true;
    return item.tag === filter;
  });

  const ratingSummary = {
    average: "5.0",
    totalReviews: TESTIMONIALS_DATA.length,
    label: "Impecable"
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.08 }
    }
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.98 },
    show: { 
      opacity: 1, 
      y: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 120, damping: 14 } 
    }
  };

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-6 sm:px-8 z-10 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Title and stats summary box */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-md mb-4 text-[#fe70a8]"
          >
            <Star className="w-3.5 h-3.5 fill-[#fe70a8] stroke-[#fe70a8]" />
            <span className="text-[10px] tracking-[0.25em] font-bold uppercase">VALORACIONES DE NUESTRAS CLIENTAS</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-wide mb-5"
          >
            Opiniones & Experiencias
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm font-light text-white/70 tracking-widest uppercase mb-12"
          >
            La satisfacción de quienes confían su mirada y bienestar en nuestras manos es nuestra mayor pasión.
          </motion.p>

          {/* Premium Google Reviews Rating Block */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-black/40 border border-white/10 p-6 sm:p-8 rounded-3xl backdrop-blur-md max-w-xl mx-auto grid grid-cols-1 sm:grid-cols-3 gap-6 items-center"
          >
            <div className="text-center sm:border-r border-white/10 py-2">
              <span className="block text-5xl font-serif font-bold text-white leading-none">
                {ratingSummary.average}
              </span>
              <span className="block text-[11px] font-bold tracking-widest text-[#fe70a8] uppercase mt-2">
                Puntuación
              </span>
            </div>

            <div className="text-center sm:border-r border-white/10 py-2">
              <div className="flex justify-center space-x-1 text-[#fe70a8] mb-1.5">
                {[1, 2, 3, 4, 5].map((s) => (
                  <Star key={s} className="w-4 h-4 fill-[#fe70a8] stroke-none" />
                ))}
              </div>
              <span className="block text-xs font-light text-white/70">
                100% Calificaciones 5★
              </span>
            </div>

            <div className="text-center">
              <span className="block text-xs font-bold text-white tracking-wider uppercase">
                {ratingSummary.label}
              </span>
              <span className="block text-[10px] text-white/50 tracking-widest mt-1">
                Nasya 2, Arequipa
              </span>
            </div>
          </motion.div>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4 mb-16 max-w-2xl mx-auto">
          {[
            { id: "todos", label: "Todos" },
            { id: "pestañas", label: "Pestañas" },
            { id: "cejas", label: "Cejas & Diseño" },
            { id: "general", label: "Experiencia General" }
          ].map((tab) => {
            const isSelected = filter === tab.id;
            return (
              <motion.button
                key={tab.id}
                onClick={() => setFilter(tab.id as any)}
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.98 }}
                className={`relative px-5 py-3 rounded-full text-xs font-bold tracking-[0.18em] uppercase transition-all duration-300 cursor-pointer focus:outline-none ${
                  isSelected 
                    ? "bg-white text-black font-extrabold shadow-xl" 
                    : "bg-black/30 border border-white/10 text-white/70 hover:text-white"
                }`}
              >
                {tab.label}
                {isSelected && (
                  <motion.div 
                    layoutId="activeTestimonialTab"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#fe70a8] rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Columns / Masonry Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={filter}
            variants={containerVariants}
            initial="hidden"
            animate="show"
            exit="hidden"
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 max-w-7xl mx-auto px-1"
          >
            {filteredTestimonials.map((item) => {
              const isLiked = likedIds.includes(item.id);
              const totalLikes = (item.likes || 0) + (isLiked ? 1 : 0);

              return (
                <motion.div
                  key={item.id}
                  variants={cardVariants}
                  whileHover={{ 
                    y: -5,
                    borderColor: "rgba(254, 112, 168, 0.35)",
                    boxShadow: "0 15px 30px -10px rgba(254,112,168,0.12)"
                  }}
                  className="bg-black/40 border border-white/10 p-5 sm:p-7 md:p-8 rounded-3xl backdrop-blur-md flex flex-col justify-between transition-all duration-300 relative group"
                >
                  <div>
                    {/* Header: User details */}
                    <div className="flex flex-col xs:flex-row items-start xs:items-center space-y-3.5 xs:space-y-0 xs:space-x-4 mb-6">
                      <div className="w-12 h-12 shrink-0 bg-gradient-to-tr from-[#fe70a8] to-[#eb141d] rounded-2xl flex items-center justify-center text-white font-bold tracking-tight shadow-md">
                        {item.name.charAt(0)}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex items-center space-x-1.5">
                          <h4 className="text-sm font-bold text-white tracking-wide leading-snug break-words">
                            {item.name}
                          </h4>
                        </div>
                        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 mt-1.5 text-[10px] text-white/50 tracking-wider">
                          <span>{item.time}</span>
                          <span className="hidden xs:inline">•</span>
                          <span className="text-[#fe70a8] font-medium">{item.reviewCount}</span>
                          {item.photoCount && (
                            <>
                              <span className="hidden xs:inline">•</span>
                              <span className="text-emerald-400">{item.photoCount}</span>
                            </>
                          )}
                        </div>
                      </div>
                    </div>

                    {/* Google rating stars & Category tag */}
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex space-x-1 text-[#fe70a8]">
                        {[...Array(item.rating)].map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#fe70a8] stroke-none" />
                        ))}
                      </div>
                      <span className="text-[9px] tracking-[0.2em] font-extrabold text-[#fe70a8] uppercase bg-[#fe70a8]/10 px-2.5 py-1 rounded-full">
                        {item.tag === "pestañas" ? "Pestañas" : item.tag === "cejas" ? "Cejas" : "Studio"}
                      </span>
                    </div>

                    {/* Review text */}
                    <p className="text-xs sm:text-[13px] text-white/80 font-light leading-relaxed mb-6 font-sans italic">
                      “ {item.text} ”
                    </p>
                  </div>

                  {/* Actions footer (Likes / Verification label) */}
                  <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                    <button
                      onClick={() => handleLike(item.id)}
                      className={`flex items-center space-x-1.5 text-[11px] tracking-widest font-bold transition-all ${
                        isLiked ? "text-[#fe70a8]" : "text-white/40 hover:text-white/80"
                      }`}
                    >
                      <ThumbsUp className={`w-3.5 h-3.5 ${isLiked ? "fill-[#fe70a8]" : ""}`} />
                      <span>{totalLikes > 0 ? `${totalLikes}` : "ÚTIL"}</span>
                    </button>

                    <div className="flex items-center space-x-1 text-[10px] text-emerald-400 font-semibold tracking-wider uppercase bg-emerald-500/10 px-2 py-0.5 rounded">
                      <Check className="w-3 h-3" />
                      <span>Verificado</span>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Home navigation footer backlink */}
        <div className="text-center mt-14">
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
