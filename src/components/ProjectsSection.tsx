import React, { useState, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ExternalLink, Layers, Award, Sparkles, Terminal, Code2 } from "lucide-react";

interface ProjectsSectionProps {
  theme?: "light" | "dark";
}

interface Project {
  title: string;
  role: string;
  tech: string[];
  desc: string;
  url: string;
  category: "React" | "GSAP" | "Core";
}

export default function ProjectsSection({ theme = "dark" }: ProjectsSectionProps) {
  const [activeFilter, setActiveFilter] = useState<"All" | "React" | "GSAP" | "Core">("All");
  const isLight = theme === "light";

  const categories = [
    { id: "All" as const, label: "All Works" },
    { id: "React" as const, label: "React.js Apps" },
    { id: "GSAP" as const, label: "GSAP / Motion" },
    { id: "Core" as const, label: "Core Web" },
  ];

  const projects: Project[] = [
    {
      title: "Flighthub",
      role: "Frontend Developer",
      tech: ["HTML5", "CSS3", "JavaScript", "Figma Design"],
      desc: "Developed the complete frontend UI of a live airport lounge booking platform based on Figma designs. Crafted responsive multi-page interfaces and custom booking flows.",
      url: "https://lounge.flighthub.com/",
      category: "Core",
    },
    {
      title: "World of Schools",
      role: "Frontend Developer",
      tech: ["HTML5", "CSS3", "JavaScript"],
      desc: "Developed and maintained multiple pages of a massive school directory platform in Dubai. Implemented responsive layouts and optimized web assets to improve load alignment.",
      url: "https://ae.worldofschools.com/en/dubai/home",
      category: "Core",
    },
    {
      title: "UK Groceries",
      role: "UI Engineer",
      tech: ["React.js", "Tailwind CSS", "Framer Motion", "PHP"],
      desc: "Built a fully responsive modern grocery e-commerce platform. Engineered smooth UI animations, designed modular reusable components, and integrated backend-ready schema patterns.",
      url: "https://ukgroceries.vercel.app",
      category: "React",
    },
    {
      title: "Ahlan Meet & Assist",
      role: "Frontend Specialist",
      tech: ["HTML", "CSS", "GSAP Motion"],
      desc: "Created booking module UI for elite airport assistance services. Deployed smooth scroll timelines, complex GSAP animations, with robust cross-browser support.",
      url: "https://ahlanmeetassist.com",
      category: "GSAP",
    },
    {
      title: "UBK Dubai",
      role: "Frontend Developer",
      tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      desc: "Developed a responsive corporate website using structured layouts. Ensured mobile responsiveness, robust cross-browser support, and clean accessibility compliance.",
      url: "https://ubkdubai.com",
      category: "Core",
    },
    {
      title: "Websmith2025",
      role: "Portfolio Builder",
      tech: ["React.js", "Tailwind CSS", "Vite Tools"],
      desc: "Developed a personal web showcase portfolio demonstrating performance, clean layout composition, modern styling rules, and state modularization.",
      url: "https://websmith2025.vercel.app",
      category: "React",
    },
  ];

  const filteredProjects = activeFilter === "All"
    ? projects
    : projects.filter((p) => p.category === activeFilter);

  // Helper to render beautiful SVGs inside card headers
  const renderSVGHeader = (title: string) => {
    switch (title) {
      case "Flighthub":
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="160" fill="url(#fhGrad)" />
            {/* Airport flight paths */}
            <path d="M50 120 C 120 40, 280 40, 350 120" stroke="rgba(217, 70, 239, 0.45)" strokeWidth="2" strokeDasharray="6 6" />
            <path d="M80 130 C 160 50, 240 50, 320 130" stroke="rgba(168, 85, 247, 0.35)" strokeWidth="1.5" />
            {/* Radar glow */}
            <circle cx="200" cy="60" r="40" stroke="rgba(217, 70, 239, 0.15)" strokeWidth="1" />
            <circle cx="200" cy="60" r="2" fill="#d946ef" />
            {/* Curved connections */}
            <circle cx="270" cy="50" r="3" fill="#a855f7" className="animate-pulse" />
            <circle cx="130" cy="50" r="3.5" fill="#ec4899" />
            <defs>
              <linearGradient id="fhGrad" x1="0" y1="0" x2="400" y2="160" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1e0b36" />
                <stop offset="1" stopColor="#0d0418" />
              </linearGradient>
            </defs>
          </svg>
        );
      case "World of Schools":
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="160" fill="url(#wosGrad)" />
            {/* Grid network */}
            <line x1="100" y1="40" x2="300" y2="120" stroke="rgba(139, 92, 246, 0.2)" strokeWidth="1" />
            <line x1="100" y1="120" x2="300" y2="40" stroke="rgba(139, 92, 246, 0.2)" strokeWidth="1" />
            <line x1="200" y1="20" x2="200" y2="140" stroke="rgba(139, 92, 246, 0.15)" strokeWidth="1" />
            {/* Nodes */}
            <rect x="180" y="60" width="40" height="40" rx="8" stroke="rgba(168, 85, 247, 0.3)" fill="rgba(168, 85, 247, 0.05)" strokeWidth="1.5" />
            <circle cx="100" cy="40" r="6" fill="#8b5cf6" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
            <circle cx="300" cy="120" r="6" fill="#ec4899" stroke="rgba(255,255,255,0.1)" strokeWidth="2" />
            <circle cx="100" cy="120" r="4" fill="#a855f7" />
            <circle cx="300" cy="40" r="4" fill="#d946ef" />
            <defs>
              <linearGradient id="wosGrad" x1="0" y1="0" x2="400" y2="160" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0a0f2b" />
                <stop offset="1" stopColor="#030514" />
              </linearGradient>
            </defs>
          </svg>
        );
      case "UK Groceries":
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="160" fill="url(#ukgGrad)" />
            {/* Grocery scanning mesh */}
            <path d="M 50 140 H 350" stroke="rgba(217, 70, 239, 0.25)" strokeWidth="1" />
            <path d="M 120 140 L 160 50 H 240 L 280 140" stroke="rgba(217, 70, 239, 0.4)" strokeWidth="1.5" fill="rgba(217, 70, 239, 0.03)" />
            {/* Digital abstract boxes */}
            <rect x="185" y="70" width="30" height="30" rx="5" fill="rgba(168, 85, 247, 0.2)" stroke="rgba(168, 85, 247, 0.5)" strokeWidth="1" />
            <circle cx="150" cy="100" r="12" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="1.5" />
            <circle cx="250" cy="100" r="8" fill="rgba(139, 92, 246, 0.4)" />
            <defs>
              <linearGradient id="ukgGrad" x1="0" y1="0" x2="400" y2="160" gradientUnits="userSpaceOnUse">
                <stop stopColor="#081a17" />
                <stop offset="1" stopColor="#020908" />
              </linearGradient>
            </defs>
          </svg>
        );
      case "Ahlan Meet & Assist":
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="160" fill="url(#ahlGrad)" />
            {/* GSAP Motion curves & timelines */}
            <path d="M20 80 Q 110 10, 200 80 T 380 80" stroke="rgba(168, 85, 247, 0.5)" strokeWidth="2" />
            <path d="M20 80 Q 110 150, 200 80 T 380 80" stroke="rgba(236, 72, 153, 0.3)" strokeWidth="1.5" />
            {/* Keyframe nodes */}
            <circle cx="110" cy="45" r="5" fill="#d946ef" stroke="#fff" strokeWidth="1" />
            <circle cx="290" cy="45" r="5" fill="#a855f7" stroke="#fff" strokeWidth="1" />
            <circle cx="200" cy="80" r="3" fill="#fff" />
            {/* Timeline ticks */}
            <line x1="50" y1="130" x2="350" y2="130" stroke="rgba(255,255,255,0.15)" strokeWidth="1" />
            <line x1="100" y1="125" x2="100" y2="135" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            <line x1="200" y1="125" x2="200" y2="135" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            <line x1="300" y1="125" x2="300" y2="135" stroke="rgba(255,255,255,0.3)" strokeWidth="1" />
            <defs>
              <linearGradient id="ahlGrad" x1="0" y1="0" x2="400" y2="160" gradientUnits="userSpaceOnUse">
                <stop stopColor="#220e2e" />
                <stop offset="1" stopColor="#0e0414" />
              </linearGradient>
            </defs>
          </svg>
        );
      case "UBK Dubai":
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="160" fill="url(#ubkGrad)" />
            {/* Corporate block structure */}
            <rect x="50" y="30" width="120" height="45" rx="6" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="1" fill="rgba(139, 92, 246, 0.03)" />
            <rect x="230" y="30" width="120" height="45" rx="6" stroke="rgba(139, 92, 246, 0.3)" strokeWidth="1" fill="rgba(139, 92, 246, 0.03)" />
            <rect x="50" y="95" width="300" height="35" rx="6" stroke="rgba(217, 70, 239, 0.35)" strokeWidth="1.5" fill="rgba(217, 70, 239, 0.05)" />
            {/* Alignment markers */}
            <circle cx="110" cy="52" r="3" fill="#8b5cf6" />
            <circle cx="290" cy="52" r="3" fill="#ec4899" />
            <defs>
              <linearGradient id="ubkGrad" x1="0" y1="0" x2="400" y2="160" gradientUnits="userSpaceOnUse">
                <stop stopColor="#0c1836" />
                <stop offset="1" stopColor="#040a18" />
              </linearGradient>
            </defs>
          </svg>
        );
      case "Websmith2025":
      default:
        return (
          <svg className="w-full h-full object-cover" viewBox="0 0 400 160" fill="none" xmlns="http://www.w3.org/2000/svg">
            <rect width="400" height="160" fill="url(#wsGrad)" />
            {/* Interactive portal mockup */}
            <circle cx="200" cy="80" r="30" stroke="rgba(217, 70, 239, 0.3)" strokeWidth="1" />
            <circle cx="200" cy="80" r="45" stroke="rgba(168, 85, 247, 0.2)" strokeWidth="1" strokeDasharray="4 4" />
            <circle cx="200" cy="80" r="15" fill="rgba(217, 70, 239, 0.08)" />
            {/* Floating micro items */}
            <rect x="60" y="65" width="30" height="30" rx="6" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <rect x="310" y="65" width="30" height="30" rx="6" stroke="rgba(255,255,255,0.1)" strokeWidth="1" />
            <circle cx="75" cy="80" r="2" fill="#8b5cf6" />
            <circle cx="325" cy="80" r="2" fill="#ec4899" />
            <defs>
              <linearGradient id="wsGrad" x1="0" y1="0" x2="400" y2="160" gradientUnits="userSpaceOnUse">
                <stop stopColor="#1a082b" />
                <stop offset="1" stopColor="#08020e" />
              </linearGradient>
            </defs>
          </svg>
        );
    }
  };

  return (
    <section
      id="projects"
      className={`relative w-full py-24 border-t overflow-hidden transition-colors duration-500 ${
        isLight ? "bg-[#fafafc] border-neutral-200 text-neutral-800" : "bg-[#030303] border-neutral-900/60 text-white"
      }`}
    >
      {/* Dynamic glow details */}
      <div className="absolute left-1/4 top-1/4 w-[35vw] h-[35vw] rounded-full bg-purple-500/5 blur-[120px] pointer-events-none" />
      <div className="absolute right-1/4 bottom-1/4 w-[30vw] h-[30vw] rounded-full bg-fuchsia-500/4 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-24 relative z-10">
        
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div className="text-left">
            <span className={`text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full border mb-4 inline-block transition-colors duration-500 ${
              isLight
                ? "text-fuchsia-700 bg-fuchsia-50 border-fuchsia-100/60"
                : "text-fuchsia-500 bg-fuchsia-950/20 border-fuchsia-800/20"
            }`}>
              Portfolio Works
            </span>
            <h2 className="text-4xl sm:text-5xl font-outfit font-black tracking-tight uppercase leading-none">
              Featured{" "}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-purple-400 drop-shadow-[0_0_15px_rgba(217,70,239,0.25)]">
                Production
              </span>
            </h2>
          </div>

          {/* Filtering controls */}
          <div className="flex flex-wrap gap-2 select-none">
            {categories.map((cat) => {
              const isActive = activeFilter === cat.id;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveFilter(cat.id)}
                  className={`text-xs font-outfit px-4 py-2 rounded-full border transition-all duration-300 cursor-pointer ${
                    isActive
                      ? isLight
                        ? "bg-fuchsia-600 border-fuchsia-500 text-white shadow-sm"
                        : "bg-fuchsia-700 border-fuchsia-600 text-white shadow-[0_0_15px_rgba(217,70,239,0.35)]"
                      : isLight
                      ? "bg-white border-neutral-200 text-neutral-600 hover:bg-neutral-50 hover:border-neutral-300"
                      : "bg-neutral-900/40 border-neutral-850 text-neutral-400 hover:border-neutral-750 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Project grid containing dynamic morphing layout */}
        <motion.div 
          layout 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((proj) => (
              <ProjectCard key={proj.title} proj={proj} isLight={isLight} renderSVGHeader={renderSVGHeader} />
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}

/* Internal Card Component mapping mouse moves to 3D Rotations & Glows */
interface ProjectCardProps {
  key?: React.Key | string;
  proj: Project;
  isLight: boolean;
  renderSVGHeader: (title: string) => React.ReactNode;
}

function ProjectCard({ proj, isLight, renderSVGHeader }: ProjectCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const [style, setStyle] = useState<React.CSSProperties>({
    transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
    transition: "transform 0.4s ease, box-shadow 0.4s ease",
  });
  const [glowStyle, setGlowStyle] = useState<React.CSSProperties>({
    opacity: 0,
  });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const card = cardRef.current;
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    const px = (x / rect.width) * 2 - 1;
    const py = (y / rect.height) * 2 - 1;

    // Apply tilt values
    const maxTilt = 8;
    const rX = -py * maxTilt;
    const rY = px * maxTilt;

    setStyle({
      transform: `perspective(1000px) rotateX(${rX}deg) rotateY(${rY}deg)`,
      transition: "transform 0.08s ease, box-shadow 0.08s ease",
    });

    setGlowStyle({
      opacity: 1,
      background: `radial-gradient(160px circle at ${x}px ${y}px, ${
        isLight ? "rgba(168, 85, 247, 0.16)" : "rgba(217, 70, 239, 0.16)"
      }, transparent 80%)`,
    });
  };

  const handleMouseLeave = () => {
    setStyle({
      transform: "perspective(1000px) rotateX(0deg) rotateY(0deg)",
      transition: "transform 0.4s ease, box-shadow 0.4s ease",
    });
    setGlowStyle({
      opacity: 0,
      transition: "opacity 0.4s ease",
    });
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.94 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.94 }}
      transition={{ duration: 0.45 }}
      className="h-full"
    >
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={style}
        className={`relative rounded-3xl overflow-hidden border h-full flex flex-col justify-between group shadow-sm transition-all duration-300 ${
          isLight
            ? "bg-white border-neutral-200 hover:shadow-[0_12px_30px_rgba(168,85,247,0.08)]"
            : "bg-neutral-900/35 border-neutral-850 hover:border-neutral-800 hover:shadow-[0_12px_30px_rgba(0,0,0,0.5)]"
        }`}
      >
        {/* Spotlight Glow Follow Overlay */}
        <div 
          className="absolute inset-0 pointer-events-none z-25 transition-opacity" 
          style={glowStyle} 
        />

        {/* Dynamic Graphic Banner */}
        <div className="relative aspect-[16/7] w-full border-b overflow-hidden pointer-events-none select-none transition-colors duration-500 border-inherit">
          {renderSVGHeader(proj.title)}
          {/* Shadow vignette overlay inside card graphic */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-black/10" />
        </div>

        {/* Content Block */}
        <div className="p-5 flex-grow flex flex-col justify-between items-start">
          <div className="w-full">
            <div className="flex justify-between items-start mb-2.5">
              <h3 className={`font-bold font-outfit text-md tracking-tight group-hover:text-fuchsia-400 transition-colors flex items-center gap-1.5 ${
                isLight ? "text-neutral-900" : "text-white"
              }`}>
                {proj.title}
              </h3>
              <span className={`text-[9px] uppercase tracking-widest px-2.5 py-0.5 rounded-full border font-outfit font-semibold transition-colors duration-500 ${
                isLight
                  ? "bg-fuchsia-100/50 text-fuchsia-700 border-fuchsia-200/50"
                  : "bg-fuchsia-950/45 text-fuchsia-400 border-fuchsia-900/30"
              }`}>{proj.role}</span>
            </div>
            
            <p className={`text-xs font-outfit leading-relaxed mb-4 transition-colors ${
              isLight ? "text-neutral-500" : "text-neutral-400"
            }`}>
              {proj.desc}
            </p>
          </div>

          <div className="w-full">
            {/* Tech tag list */}
            <div className="flex flex-wrap gap-1.5 mb-5 select-none">
              {proj.tech.map((t) => (
                <span
                  key={t}
                  className={`text-[9px] font-mono px-2 py-0.5 rounded border transition-colors duration-500 ${
                    isLight
                      ? "text-neutral-600 bg-neutral-100 border-neutral-200"
                      : "text-neutral-300 bg-neutral-950/50 border-neutral-850"
                  }`}
                >
                  {t}
                </span>
              ))}
            </div>

            {/* CTA Live Site Button */}
            <a
              href={proj.url}
              target="_blank"
              rel="noopener noreferrer"
              className={`w-full flex items-center justify-center gap-1.5 py-2.5 rounded-xl border text-xs font-outfit font-medium transition-all group/btn cursor-pointer ${
                isLight
                  ? "bg-neutral-50 border-neutral-200 text-neutral-700 hover:bg-fuchsia-50/20 hover:border-fuchsia-200 hover:text-fuchsia-700"
                  : "bg-neutral-950/50 border-neutral-850 text-neutral-300 hover:bg-fuchsia-950/10 hover:border-fuchsia-900/40 hover:text-fuchsia-400"
              }`}
            >
              <span>Explore Live</span>
              <ExternalLink size={10} className="transition-transform group-hover/btn:-translate-y-0.5 group-hover/btn:translate-x-0.5" />
            </a>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
