import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Play, 
  Pause, 
  Volume2, 
  VolumeX, 
  Sparkles, 
  Heart, 
  ChevronRight,
  Eye,
  Camera,
  Layers,
  Scissors
} from "lucide-react";

interface GalleryVideo {
  id: number;
  src: string;
  title: string;
  subtitle: string;
  category: "cejas" | "pestañas" | "facial";
  treatment: string;
  duration: string;
  description: string;
}

const GALLERY_VIDEOS: GalleryVideo[] = [
  {
    id: 1,
    src: "https://cdn.builder.io/o/assets%2Fde705c1dee2245848d4d2c7a765c1a47%2F91251115fcfc431e8f4ae0377257750d?alt=media&token=4730ee5c-345f-46bf-9b30-ed3f27eeb42e&apiKey=de705c1dee2245848d4d2c7a765c1a47",
    title: "Laminado de Cejas Ultra Preciso",
    subtitle: "Lami Brow Technic",
    category: "cejas",
    treatment: "Laminado & Peinado",
    duration: "Tratamiento de 45 mins",
    description: "Definición y volumen natural de impacto. Reestructuramos y fijamos cada vello para lograr una mirada expresiva, ordenada y sofisticada sin perder la naturalidad de tus facciones."
  },
  {
    id: 2,
    src: "https://cdn.builder.io/o/assets%2Fde705c1dee2245848d4d2c7a765c1a47%2F12e36df1f5864986865e3778b02aba64?alt=media&token=e6e4fb20-6047-48cb-a059-6cd06394c4cb&apiKey=de705c1dee2245848d4d2c7a765c1a47",
    title: "Extensiones de Pestañas a Medida",
    subtitle: "Mirada Sublime",
    category: "pestañas",
    treatment: "Classic & Volume Mix",
    duration: "Tratamiento de 90 mins",
    description: "Diseño personalizado adaptando cada extensión a la forma de tu ojo. Estilo supernatural, flexible y de larga duración para un efecto de mirada despierta de día y de noche."
  },
  {
    id: 3,
    src: "https://cdn.builder.io/o/assets%2Fde705c1dee2245848d4d2c7a765c1a47%2F66ba2bb31a884bca8f73409d9fdb7849?alt=media&token=c6c96cd9-cbbd-4940-b790-333d20fc33b2&apiKey=de705c1dee2245848d4d2c7a765c1a47",
    title: "Experiencia Completa en Cabina",
    subtitle: "Diseño de Mirada Premium",
    category: "facial",
    treatment: "Tratamiento Combo de Autor",
    duration: "Tratamiento de 120 mins",
    description: "Nuestra clienta nos comparte su opinión real mientras le realizamos un laminado y extensión de pestañas personalizado. Un protocolo relajante con máxima comodidad y resultados impecables."
  }
];

interface GalleryProps {
  onBackToHome: () => void;
}

export default function Gallery({ onBackToHome }: GalleryProps) {
  const [filter, setFilter] = useState<"todos" | "cejas" | "pestañas" | "facial">("todos");
  const [playingId, setPlayingId] = useState<number | null>(null);
  const [mutedStates, setMutedStates] = useState<Record<number, boolean>>({
    1: true,
    2: true,
    3: true
  });

  const videoRefs = useRef<Record<number, HTMLVideoElement | null>>({});

  const handlePlayPause = (id: number) => {
    const video = videoRefs.current[id];
    if (!video) return;

    if (playingId === id) {
      video.pause();
      setPlayingId(null);
    } else {
      // Pause other playing video if any
      if (playingId && videoRefs.current[playingId]) {
        videoRefs.current[playingId]?.pause();
      }
      video.play().catch((err) => console.log("Play failed:", err));
      setPlayingId(id);
    }
  };

  const handleToggleMute = (e: React.MouseEvent, id: number) => {
    e.stopPropagation(); // Prevent play/pause trigger
    const video = videoRefs.current[id];
    if (!video) return;

    const currentMuted = mutedStates[id];
    video.muted = !currentMuted;
    setMutedStates({
      ...mutedStates,
      [id]: !currentMuted
    });
  };

  const filteredVideos = GALLERY_VIDEOS.filter((video) => {
    if (filter === "todos") return true;
    return video.category === filter;
  });

  return (
    <div className="relative min-h-screen pt-32 pb-24 px-6 sm:px-8 z-10 w-full overflow-hidden">
      <div className="max-w-7xl mx-auto">
        
        {/* Title & Decorative Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="inline-flex items-center space-x-2 bg-white/10 px-4 py-1.5 rounded-full backdrop-blur-md mb-4 text-[#fe70a8]"
          >
            <Camera className="w-3.5 h-3.5" />
            <span className="text-[10px] tracking-[0.25em] font-bold uppercase">GALERÍA AUDIOVISUAL DE RESULTADOS</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-4xl sm:text-5xl font-serif font-bold text-white tracking-wide mb-5"
          >
            Casos Reales en Movimiento
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8 }}
            transition={{ delay: 0.2 }}
            className="text-xs sm:text-sm font-light text-white/70 tracking-widest uppercase max-w-2xl mx-auto leading-relaxed"
          >
            Descubre en video el antes, el proceso de alta precisión en cabina y los deslumbrantes acabados de nuestras cejas y pestañas de autor.
          </motion.p>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap justify-center gap-2.5 sm:gap-4 mb-16 max-w-xl mx-auto">
          {[
            { id: "todos", label: "Toda la Galería" },
            { id: "cejas", label: "Laminado de Cejas" },
            { id: "pestañas", label: "Pestañas Lash" },
            { id: "facial", label: "Full Experiencia" }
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
                    layoutId="activeGalleryTab"
                    className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-[#fe70a8] rounded-full"
                    transition={{ type: "spring", stiffness: 300, damping: 20 }}
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Vertical Video Showcase Grid */}
        <AnimatePresence mode="wait">
          <motion.div 
            key={filter}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.4 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 sm:gap-10 max-w-6xl mx-auto"
          >
            {filteredVideos.map((video) => {
              const isPlaying = playingId === video.id;
              const isMuted = mutedStates[video.id];

              return (
                <motion.div
                  key={video.id}
                  whileHover={{ y: -6 }}
                  transition={{ type: "spring", stiffness: 100, damping: 15 }}
                  className="bg-black/45 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md flex flex-col justify-between relative group gpu-accelerated"
                >
                  {/* Decorative faint category sticker */}
                  <span className="absolute top-5 left-5 z-20 text-[9px] tracking-[0.25em] font-extrabold text-white uppercase bg-black/60 border border-white/10 px-3 py-1.5 rounded-xl backdrop-blur-md">
                    {video.category === "cejas" ? "Cejas Laminadas" : video.category === "pestañas" ? "Lash Extension" : "Experiencia Nara"}
                  </span>

                  {/* Vertical Video Box (9:16 vertical ratio structure) */}
                  <div 
                    className="relative aspect-[9/16] bg-zinc-950 overflow-hidden cursor-pointer gpu-accelerated"
                    onClick={() => handlePlayPause(video.id)}
                  >
                    <video
                      ref={(el) => { videoRefs.current[video.id] = el; }}
                      src={video.src}
                      playsInline
                      loop
                      preload="metadata"
                      muted={isMuted}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-102 gpu-accelerated"
                    />

                    {/* Faint elegant black gradient overlay on video */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/10 to-black/35 z-10 transition-opacity duration-300 group-hover:opacity-90" />

                    {/* Mute button layout at the top right of the video */}
                    <button
                      onClick={(e) => handleToggleMute(e, video.id)}
                      className="absolute top-4 right-4 z-20 w-10 h-10 bg-black/60 hover:bg-black/80 border border-white/10 text-white rounded-full flex items-center justify-center transition-all shadow-md focus:outline-none cursor-pointer"
                      title={isMuted ? "Activar Sonido" : "Silenciar"}
                    >
                      {isMuted ? (
                        <VolumeX className="w-4 h-4 text-white/80" />
                      ) : (
                        <Volume2 className="w-4 h-4 text-[#fe70a8] animate-bounce" style={{ animationDuration: "1s" }} />
                      )}
                    </button>

                    {/* Play/Pause state center overlay */}
                    <div className="absolute inset-0 flex items-center justify-center z-15">
                      <motion.div
                        animate={{ 
                          scale: isPlaying ? 0.8 : 1, 
                          opacity: isPlaying ? 0 : 1 
                        }}
                        transition={{ duration: 0.3 }}
                        className="w-16 h-16 bg-white/10 backdrop-blur-md hover:bg-white/20 border border-white/20 rounded-full flex items-center justify-center shadow-2xl transition-all"
                      >
                        {isPlaying ? (
                          <Pause className="w-6 h-6 text-white fill-white ml-0" />
                        ) : (
                          <Play className="w-6 h-6 text-white fill-white ml-1 animate-pulse" />
                        )}
                      </motion.div>
                    </div>

                    {/* Subtle instructions in bottom layer of the video */}
                    <div className="absolute bottom-5 left-0 right-0 text-center z-20 select-none pointer-events-none px-4">
                      <span className="inline-block text-[10px] tracking-[0.25em] font-extrabold text-white/90 uppercase drop-shadow-md">
                        {isPlaying ? "PULSA PARA PAUSAR" : "PULSA PARA NAVEGAR / VER DETALLE"}
                      </span>
                    </div>
                  </div>

                  {/* Metadata and Description segment under the video */}
                  <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between border-t border-white/5">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-[10px] font-bold tracking-widest text-[#fe70a8] uppercase font-sans">
                          {video.subtitle}
                        </span>
                        <span className="text-[10px] text-zinc-500 font-mono">
                          {video.duration}
                        </span>
                      </div>
                      
                      <h3 className="text-lg sm:text-xl font-serif font-bold text-white tracking-wide mb-3 leading-snug">
                        {video.title}
                      </h3>
                      
                      <p className="text-xs sm:text-[13px] text-white/70 font-light leading-relaxed mb-5">
                        {video.description}
                      </p>
                    </div>

                    {/* Action tags */}
                    <div className="flex items-center justify-between pt-4 border-t border-white/5 mt-auto">
                      <span className="text-[10px] font-semibold tracking-wider text-emerald-400 capitalize bg-emerald-500/10 px-2.5 py-1 rounded">
                        {video.treatment}
                      </span>
                      
                      <button 
                        onClick={() => handlePlayPause(video.id)}
                        className="inline-flex items-center space-x-1.5 text-xs font-bold text-[#fe70a8] hover:text-white transition-colors tracking-wider uppercase bg-white/5 hover:bg-[#fe70a8]/10 px-4 py-2 rounded-xl"
                      >
                        <span>{isPlaying ? "Pausar" : "Reproducir"}</span>
                        <ChevronRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>

                </motion.div>
              );
            })}
          </motion.div>
        </AnimatePresence>

        {/* Image Gallery Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-20 max-w-6xl mx-auto"
        >
          <div className="text-center mb-12">
            <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide mb-3">
              Galería de Resultados
            </h3>
            <p className="text-xs sm:text-sm text-white/60 tracking-widest uppercase max-w-2xl mx-auto">
              Descubre más casos de nuestros servicios premium
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                id: 1,
                src: "https://cdn.builder.io/api/v1/image/assets%2Fde705c1dee2245848d4d2c7a765c1a47%2F8834704e09a84b5391b68229f5f01bcd?format=webp&width=800&height=1200",
                alt: "Resultado cejas laminadas"
              },
              {
                id: 2,
                src: "https://cdn.builder.io/api/v1/image/assets%2Fde705c1dee2245848d4d2c7a765c1a47%2F949f3994828f41b6a6b1ee5afc307553?format=webp&width=800&height=1200",
                alt: "Resultado pestañas premium"
              },
              {
                id: 3,
                src: "https://cdn.builder.io/api/v1/image/assets%2Fde705c1dee2245848d4d2c7a765c1a47%2Fc0b4bc951a1f4022829ec1fdf93d309f?format=webp&width=800&height=1200",
                alt: "Resultado mirada completa"
              },
              {
                id: 4,
                src: "https://cdn.builder.io/api/v1/image/assets%2Fde705c1dee2245848d4d2c7a765c1a47%2Fc4e9cae65b444d91a71226679e2c2aae?format=webp&width=800&height=1200",
                alt: "Equipo Nara"
              },
              {
                id: 5,
                src: "https://cdn.builder.io/api/v1/image/assets%2Fde705c1dee2245848d4d2c7a765c1a47%2F5ceafb0a477d4f4289de6ee9e1547c29?format=webp&width=800&height=1200",
                alt: "Resultado wet lashes"
              },
              {
                id: 6,
                src: "https://cdn.builder.io/api/v1/image/assets%2Fde705c1dee2245848d4d2c7a765c1a47%2F03607a96992c414d915d63fb1ea10688?format=webp&width=800&height=1200",
                alt: "Resultado mascara lashes"
              }
            ].map((image) => (
              <motion.div
                key={image.id}
                whileHover={{ y: -6, transition: { type: "spring", stiffness: 100, damping: 15 } }}
                className="bg-black/45 border border-white/10 rounded-3xl overflow-hidden backdrop-blur-md group gpu-accelerated"
              >
                <div className="relative aspect-[3/4] bg-zinc-950 overflow-hidden cursor-pointer">
                  <img
                    src={image.src}
                    alt={image.alt}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 gpu-accelerated"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Gallery bottom call to action card */}
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-gradient-to-tr from-[#fe70a8]/15 via-black/40 to-transparent border border-white/10 rounded-3xl p-8 sm:p-10 max-w-4xl mx-auto mt-20 text-center relative overflow-hidden"
        >
          <div className="absolute top-0 right-0 transform translate-x-1/3 -translate-y-1/3 opacity-10">
            <Sparkles className="w-64 h-64 text-[#fe70a8]" />
          </div>

          <span className="inline-flex items-center space-x-1.5 text-[9px] tracking-[0.3em] font-black text-[#fe70a8] uppercase bg-white/5 px-3.5 py-1.5 rounded-full mb-4">
            <Sparkles className="w-3 h-3" />
            <span>¿QUIERES RESULTADOS ASÍ DE IMPECABLES?</span>
          </span>

          <h3 className="text-2xl sm:text-3xl font-serif font-bold text-white tracking-wide mb-4 leading-snug max-w-xl mx-auto">
            Disfruta de una Experiencia Totalmente Personalizada en Nara
          </h3>

          <p className="text-xs sm:text-sm text-white/75 font-light max-w-2xl mx-auto mb-8 leading-relaxed font-sans">
            Cada servicio que diseñamos tiene como prioridad conservar el brillo y la salud natural de tu mirada. Planifiquemos juntas tu próxima visita y consigue pestañas y cejas hermosas que complementen tus facciones de la mejor manera.
          </p>

          <button
            onClick={() => {
              // Custom notification or simple event
              alert("El módulo para reservar tu cita previa estará disponible en breve en este mismo botón.");
            }}
            className="inline-flex items-center space-x-2.5 bg-white text-black hover:bg-[#fe70a8] hover:text-white px-7 py-4 rounded-full text-xs font-bold tracking-[0.2em] uppercase transition-all duration-300 shadow-xl cursor-pointer"
          >
            <span>RESERVAR MI TRATAMIENTO DE MIRADA</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </motion.div>

        {/* Back link */}
        <div className="text-center mt-16">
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
