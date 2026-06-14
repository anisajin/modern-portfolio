import { motion } from "motion/react";
import { Mail, ChevronRight, Download } from "lucide-react";

interface LeftColumnProps {
  onViewProjects: () => void;
  onBadgeClick: () => void;
  theme: "light" | "dark";
}

export default function LeftColumn({ onViewProjects, onBadgeClick, theme }: LeftColumnProps) {
  // Stagger Container configuration
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.16,
        delayChildren: 0.1,
      },
    },
  };

  // Graceful rise & fade-in for child elements
  const itemVariants = {
    hidden: { opacity: 0, y: 20, x: -10 },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: {
        duration: 0.7,
        ease: [0.16, 1, 0.3, 1], // Smooth custom easeOutExpo
      },
    },
  };

  const isLight = theme === "light";

  return (
    <motion.div
      variants={containerVariants}
      initial="hidden"
      animate="visible"
      className="flex flex-col items-start justify-center space-y-6 md:space-y-8 z-10 w-full lg:max-w-[48%]"
    >
      {/* 50+ Email Templates Badge */}
      <motion.div
        variants={itemVariants}
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.98 }}
        onClick={onBadgeClick}
        className={`flex items-center space-x-3 px-4 py-2 rounded-full border cursor-pointer transition-all duration-300 ${
          isLight 
            ? "border-fuchsia-200 bg-fuchsia-100/40 hover:bg-fuchsia-100/80 shadow-sm" 
            : "border-fuchsia-800/40 bg-fuchsia-950/15 hover:bg-fuchsia-950/30 shadow-[0_0_15px_rgba(168,85,247,0.05)]"
        }`}
      >
        <span className="w-6 h-6 rounded-full bg-fuchsia-600 flex items-center justify-center text-white">
          <Mail size={12} strokeWidth={2.5} />
        </span>
        <span className={`text-xs md:text-sm font-outfit font-medium tracking-wide transition-colors duration-500 ${
          isLight ? "text-fuchsia-950" : "text-neutral-100"
        }`}>
          50+ Email Templates
        </span>
      </motion.div>

      {/* Hero Big Headline */}
      <motion.h1 
        variants={itemVariants} 
        className="flex flex-col text-left space-y-1"
      >
        <span className={`text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-outfit font-extralight tracking-tight uppercase leading-[0.95] transition-colors duration-500 ${
          isLight ? "text-neutral-500" : "text-neutral-300"
        }`}>
          Built
        </span>
        <span className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-outfit font-extrabold tracking-tight leading-[0.95] transition-colors duration-500 ${
          isLight ? "text-neutral-900" : "text-white"
        }`}>
          Production
        </span>
        <span className={`text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-outfit font-extrabold tracking-tight leading-[0.95] transition-colors duration-500 ${
          isLight ? "text-neutral-900" : "text-white"
        }`}>
          Websites
        </span>
      </motion.h1>

      {/* Sub-metric Section: Large Arrow + 15+ Pixel Stat */}
      <motion.div 
        variants={itemVariants}
        className="flex items-center space-x-5 py-2"
      >
        {/* Continuous looping animation wrapped in another motion element to preserve entry variants */}
        <motion.div
          animate={{ x: [0, 4, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="relative flex items-center justify-center"
        >
          {/* Background Glow */}
          <div className={`absolute inset-0 blur-xl rounded-full w-14 h-14 transition-colors duration-500 ${
            isLight ? "bg-fuchsia-400/20" : "bg-fuchsia-600/30"
          }`} />
          
          <svg
            className="w-12 h-14 md:w-16 md:h-18 text-fuchsia-500 relative"
            viewBox="0 0 40 60"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 10 L32 30 L10 50"
              stroke="currentColor"
              strokeWidth="9"
              strokeLinecap="round"
              strokeLinejoin="round"
              className={isLight ? "drop-shadow-[0_4px_8px_rgba(217,70,239,0.35)]" : "drop-shadow-[0_0_10px_rgba(217,70,239,0.7)]"}
            />
          </svg>
        </motion.div>

        {/* 15+ Pixel Typography */}
        <div className="flex flex-col select-none">
          <span 
            className={`font-pixel text-6xl sm:text-7xl md:text-8xl tracking-tighter align-middle leading-none transition-all duration-500 ${
              isLight ? "text-neutral-900 drop-shadow-[0_4px_10px_rgba(0,0,0,0.06)]" : "text-white drop-shadow-[0_0_20px_rgba(255,255,255,0.15)]"
            }`}
            style={{ imageRendering: "pixelated" }}
          >
            15+
          </span>
        </div>
      </motion.div>

      {/* View Projects & Download Resume CTA Buttons */}
      <motion.div 
        variants={itemVariants}
        className="flex flex-wrap gap-4 w-full select-none"
      >
        <motion.button
          whileHover={{ 
            scale: 1.03,
            boxShadow: isLight ? "0 4px 20px rgba(217, 70, 239, 0.35)" : "0 0 25px rgba(217, 70, 239, 0.4)"
          }}
          whileTap={{ scale: 0.98 }}
          onClick={onViewProjects}
          className={`relative group flex items-center justify-between pl-6 pr-4 py-3 rounded-full bg-gradient-to-r from-fuchsia-700 via-purple-700 to-indigo-700 text-white font-outfit text-sm md:text-base font-medium tracking-wide transition-all duration-300 w-48 cursor-pointer overflow-hidden ${
            isLight ? "shadow-[0_4px_15px_rgba(168,85,247,0.25)]" : "shadow-[0_0_15px_rgba(168,85,247,0.2)]"
          }`}
        >
          <span className="relative z-10">View Projects</span>
          <div className="relative z-10 w-6 h-6 rounded-full bg-white/10 group-hover:bg-white/20 flex items-center justify-center transition-colors">
            <ChevronRight size={14} />
          </div>
          {/* Shining particle hover effect */}
          <div className="absolute inset-0 -translate-x-full h-full w-1/2 bg-gradient-to-r from-transparent via-white/15 to-transparent group-hover:animate-shine" />
        </motion.button>

        <motion.button
          whileHover={{ 
            scale: 1.03,
            borderColor: isLight ? "rgba(168, 85, 247, 0.3)" : "rgba(217, 70, 239, 0.45)",
            boxShadow: isLight ? "0 4px 15px rgba(168, 85, 247, 0.08)" : "0 0 20px rgba(168, 85, 247, 0.15)",
            backgroundColor: isLight ? "rgba(168, 85, 247, 0.04)" : "rgba(168, 85, 247, 0.08)"
          }}
          whileTap={{ scale: 0.98 }}
          onClick={() => {
              const link = document.createElement("a");
              link.href = "/Ani_Sajin_A.pdf";
              link.download = "Ani_Sajin_A.pdf";
              link.target = "_blank";
              link.rel = "noopener noreferrer";
              link.click();
            }}
          className={`relative group flex items-center justify-center gap-2.5 px-6 py-3 rounded-full border font-outfit text-sm md:text-base font-medium tracking-wide transition-all duration-300 cursor-pointer overflow-hidden ${
            isLight
              ? "border-neutral-300 bg-white text-neutral-700 hover:text-neutral-950 shadow-sm"
              : "border-neutral-700 bg-neutral-900/40 text-neutral-300 hover:text-white"
          }`}
        >
          <span>Download Resume</span>
          <Download size={14} className={`transition-colors ${isLight ? "text-neutral-500 group-hover:text-neutral-900" : "text-neutral-400 group-hover:text-white"}`} />
        </motion.button>
      </motion.div>
    </motion.div>
  );
}
