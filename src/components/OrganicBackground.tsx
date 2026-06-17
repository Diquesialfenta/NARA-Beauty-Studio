import { motion } from "motion/react";

export default function OrganicBackground() {
  return (
    <div id="organic-bg-container" className="absolute inset-0 w-full h-full overflow-hidden bg-[#eb141d] select-none z-0">
      {/* Background organic liquid vectors reproducing the retro red-and-pink shape flow */}
      <svg
        className="absolute inset-0 w-full h-full object-cover escala-retro"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Base Pink Flow (Top-Right Area Corner) with complex double animation loop */}
        <motion.path
          d="M 800 -100 C 1050 -50, 1100 150, 1450 100 L 1450 -100 Z"
          fill="#fe70a8"
          className="transform-gpu"
          style={{ willChange: "transform, opacity" }}
          animate={{ 
            scale: [1, 1.05, 0.98, 1.05, 1],
            rotate: [-2, 1, -3, 0, -2],
            skewX: [0, 2, -1, 3, 0],
            skewY: [0, -1, 2, -1, 0]
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Medium-Soft Pink Wave overlaying other elements */}
        <motion.path
          d="M 100 -50 C 350 150, 400 -80, 700 80 C 1000 240, 950 -100, 1200 -50 Z"
          fill="#fe70a8"
          opacity="0.85"
          className="transform-gpu"
          style={{ willChange: "transform, opacity" }}
          animate={{ 
            scale: [0.97, 1.04, 0.95, 1.02, 0.97],
            x: [0, 40, -20, 15, 0],
            y: [0, -15, 25, -10, 0],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Large Central Pink Lava shape - even more fluidly animated */}
        <motion.path
          d="M 300 950 C 450 700, 310 400, 550 350 C 850 300, 800 650, 1050 500 C 1200 400, 1250 800, 1450 950 Z"
          fill="#fe70a8"
          className="transform-gpu"
          style={{ willChange: "transform, opacity" }}
          animate={{ 
            y: [20, -25, 10, -5, 20],
            x: [0, -15, 20, -10, 0],
            scale: [0.98, 1.05, 0.95, 1.02, 0.98],
            rotate: [0, 2.5, -2, 1, 0],
          }}
          transition={{
            duration: 24,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Top-Left/Center Red/Pink alternating wave */}
        <motion.path
          d="M -100 200 C 150 150, 250 300, 180 500 C 100 700, -50 650, -100 500 Z"
          fill="#fe70a8"
          className="transform-gpu"
          style={{ willChange: "transform, opacity" }}
          animate={{ 
            scale: [0.95, 1.06, 0.97, 1.03, 0.95],
            rotate: [0, -4, 2, -3, 0],
            x: [0, 25, -15, 10, 0],
            y: [0, 10, -20, 5, 0]
          }}
          transition={{
            duration: 18,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Secondary beautiful accent pink bubble with vibrant flow */}
        <motion.path
          d="M 1200 250 C 1350 200, 1400 350, 1300 450 C 1150 550, 1050 350, 1200 250 Z"
          fill="#ff8bb9"
          className="transform-gpu"
          style={{ willChange: "transform, opacity" }}
          animate={{ 
            scale: [0.9, 1.08, 0.88, 1.03, 0.9],
            rotate: [8, -6, 12, -2, 8],
            x: [0, -30, 20, -10, 0],
            y: [0, -25, 15, -5, 0],
          }}
          transition={{
            duration: 15,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Soft-blending midtone pink flow for continuous dynamic organic density */}
        <motion.path
          d="M -50 600 C 100 550, 200 700, 300 600 C 400 500, 200 400, 0 450 Z"
          fill="#fe70a8"
          opacity="0.9"
          className="transform-gpu"
          style={{ willChange: "transform, opacity" }}
          animate={{
            scale: [1, 1.08, 0.95, 1.04, 1],
            rotate: [0, 5, -3, 2, 0],
            x: [-10, 20, -15, 5, -10]
          }}
          transition={{
            duration: 19,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Detailed bottom left corner swirl */}
        <motion.path
          d="M -50 950 C 50 820, 150 850, 120 950 Z"
          fill="#fe70a8"
          className="transform-gpu"
          style={{ willChange: "transform, opacity" }}
          animate={{ 
            scale: [0.95, 1.15, 0.92, 1.08, 0.95],
            rotate: [0, 3, -2, 1, 0]
          }}
          transition={{
            duration: 13,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        />

        {/* Subtly moving glowing particles / vector dots to enhance the dreamlike luxury studio feel */}
        <g opacity="0.35">
          <motion.circle
            cx="350"
            cy="250"
            r="8"
            fill="#ffffff"
            className="transform-gpu"
            style={{ willChange: "transform, opacity" }}
            animate={{ y: [0, -60, 0], x: [0, 15, 0], opacity: [0.2, 0.8, 0.2] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="1100"
            cy="600"
            r="12"
            fill="#ffffff"
            className="transform-gpu"
            style={{ willChange: "transform, opacity" }}
            animate={{ y: [0, -80, 0], x: [0, -25, 0], opacity: [0.1, 0.6, 0.1] }}
            transition={{ duration: 14, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="750"
            cy="150"
            r="6"
            fill="#ffffff"
            className="transform-gpu"
            style={{ willChange: "transform, opacity" }}
            animate={{ y: [0, -40, 0], x: [0, -20, 0], opacity: [0.3, 0.9, 0.3] }}
            transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="200"
            cy="750"
            r="10"
            fill="#ffffff"
            className="transform-gpu"
            style={{ willChange: "transform, opacity" }}
            animate={{ y: [0, -90, 0], x: [0, 30, 0], opacity: [0.15, 0.7, 0.15] }}
            transition={{ duration: 16, repeat: Infinity, ease: "easeInOut" }}
          />
          <motion.circle
            cx="1300"
            cy="300"
            r="15"
            fill="#ffffff"
            className="transform-gpu"
            style={{ willChange: "transform, opacity" }}
            animate={{ y: [0, -70, 0], x: [0, -10, 0], opacity: [0.05, 0.5, 0.05] }}
            transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
          />
        </g>

        {/* Subtle noise pattern overlay to create elite, premium texture tactile feel */}
        <rect width="100%" height="100%" fill="transparent" opacity="0.04" style={{ mixBlendMode: 'overlay' }} />
      </svg>

      {/* Decorative Warm Vignette / Subtle soft overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-black/15 pointer-events-none" />
    </div>
  );
}
