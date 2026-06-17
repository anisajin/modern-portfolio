import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import { Briefcase, Calendar, CheckSquare, ShieldCheck, MapPin, Award, Terminal } from "lucide-react";

interface ExperienceSectionProps {
  theme?: "light" | "dark";
}

interface Milestone {
  chapter: string;
  duration: string;
  title: string;
  role: string;
  desc: string;
  points: string[];
  tech: string[];
  location: string;
}

export default function ExperienceSection({ theme = "dark" }: ExperienceSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scrollProgress, setScrollProgress] = useState(0);
  const isLight = theme === "light";

  const milestones: Milestone[] = [
    {
      chapter: "Chapter I: The Induction",
      duration: "March 2023 - Onboarding",
      title: "Onboarding & Interface Pipelines",
      role: "HTML Developer",
      location: "Timesworld Media, India",
      desc: "Entered Timesworld Media & Technology Solutions Pvt. Ltd. full-time. Established high-performance Figma-to-code pipelines and standardized code formats.",
      points: [
        "Converted complex Photoshop and Figma templates to hand-crafted, pixel-perfect semantic markup.",
        "Optimized asset pipelines reducing image weight constraints and page-load latency.",
        "Implemented custom JS widgets and layout scripts for national and UAE client landing pages.",
      ],
      tech: ["HTML5", "CSS3", "JavaScript", "Adobe Photoshop", "Figma-to-Code"],
    },
    {
      chapter: "Chapter II: Directory Scaling",
      duration: "Late 2023 - 2024",
      title: "Scaling Dubai & Canadian Portals",
      role: "HTML Developer",
      location: "Dubai Directory & Canadian clients",
      desc: "Engineered core layouts and interface code forae.worldofschools.com school directory in Dubai and ukgroceries.vercel.app e-commerce.",
      points: [
        "Coded responsive layouts and directory search alignments for World of Schools Dubai.",
        "Developed modular grocery components, e-commerce cart interfaces, and CSS layouts for UK Groceries.",
        "Ensured robust SEO semantic elements, fast accessibility compliance, and cross-browser formatting.",
      ],
      tech: ["React.js", "Tailwind CSS", "Bootstrap 5", "PHP Templates", "Responsive Design"],
    },
    {
      chapter: "Chapter III: The Newsletter Engine",
      duration: "Q3 2024 - 2025",
      title: "Cross-Client Newsletter System",
      role: "Frontend Specialist",
      location: "Enterprise Marketing Assets",
      desc: "Designed and engineered over 50+ bespoke production-ready HTML email templates, scoring perfect rendering results across strict clients.",
      points: [
        "Overcame complex Outlook table layout quirks and Microsoft 365 text rendering discrepancies.",
        "Leveraged MJML and inline CSS utilities to build fluid, high-compatibility newsletters.",
        "Managed testing campaigns across Litmus and Mobile Mail Hubs to enforce 100% layout fidelity.",
      ],
      tech: ["MJML System", "HTML Table Markup", "Inline CSS Hacks", "Email Client Compatibility", "Litmus Hub"],
    },
    {
      chapter: "Chapter IV: High-Fidelity Engines",
      duration: "Late 2025 - Present",
      title: "Flighthub & Elite GSAP Portals",
      role: "HTML Developer (Timesworld)",
      location: "Global Client Implementations",
      desc: "Developed the complete frontend interface of a live airport lounge booking platform (FlightHub) and deployed complex timeline animations (Ahlan).",
      points: [
        "Built the user interfaces, responsive forms, and booking modules for lounge.flighthub.com based on Figma designs.",
        "Created GSAP scroll-triggered motion sequences and timeline alignments for Ahlan Meet & Assist.",
        "Collaborated with foreign stakeholders, UI decorators, and designers on high-fidelity features.",
      ],
      tech: ["GSAP Animations", "JavaScript (ES6+)", "React.js", "Figma Design Mockups", "WebGL Canvas Integration"],
    },
  ];

  // Scroll handler to track scroll progress inside the section for the tracer beam
  useEffect(() => {
    const handleScroll = () => {
      const el = containerRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const viewportHeight = window.innerHeight;

      const totalHeight = rect.height;
      if (rect.top < viewportHeight && rect.bottom > 0) {
        // Section is in view
        const startOffset = viewportHeight * 0.75; // Start drawing at 75% scroll depth
        const current = startOffset - rect.top;
        const progress = Math.min(1, Math.max(0, current / (totalHeight * 0.7)));
        setScrollProgress(progress);
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initial check
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="experience"
      ref={containerRef}
      className={`relative w-full py-24 border-t overflow-hidden transition-colors duration-500 ${
        isLight ? "bg-white border-neutral-200 text-neutral-800" : "bg-[#030303] border-neutral-900/60 text-white"
      }`}
    >
      {/* Decorative ambient glowing grids */}
      <div className="absolute right-1/4 top-1/3 w-[30vw] h-[30vw] rounded-full bg-fuchsia-600/3 blur-[110px] pointer-events-none" />
      <div className="absolute left-1/4 bottom-1/3 w-[35vw] h-[35vw] rounded-full bg-indigo-600/4 blur-[130px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-24 relative z-10">
        
        {/* Title Header Block */}
        <div className="mb-20 text-center">
          <span className={`text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full border mb-4 inline-block transition-colors duration-500 ${
            isLight
              ? "text-fuchsia-700 bg-fuchsia-50 border-fuchsia-100/60"
              : "text-fuchsia-500 bg-fuchsia-950/20 border-fuchsia-800/20"
          }`}>
            Professional Chronicles
          </span>
          <h2 className="text-4xl sm:text-5xl font-outfit font-black tracking-tight uppercase leading-none">
            Legendary{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-purple-400 drop-shadow-[0_0_15px_rgba(217,70,239,0.25)]">
              Timeline History
            </span>
          </h2>
          <p className={`text-xs md:text-sm font-outfit mt-4 max-w-md mx-auto leading-relaxed ${isLight ? "text-neutral-500" : "text-neutral-400"}`}>
            Exploring 3.4 years (March 2023 - Present) of full-time frontend architecture, international launches, and code achievements.
          </p>
        </div>

        {/* Achievement Statistics Panel */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-24">
          
          {/* Stat 1 */}
          <div className={`border rounded-3xl p-6 relative overflow-hidden transition-all duration-300 group ${
            isLight ? "bg-fuchsia-50/15 border-fuchsia-100/70" : "bg-neutral-900/25 border-neutral-850"
          }`}>
            <div className="absolute top-0 right-0 p-4 opacity-10 text-fuchsia-500 group-hover:scale-110 transition-transform">
              <Calendar size={48} />
            </div>
            <span className="text-xs font-mono uppercase tracking-wider text-fuchsia-500 block mb-2">Engineering Tenure</span>
            <span className={`text-3xl font-outfit font-black tracking-tight block mb-1 ${isLight ? "text-neutral-900" : "text-white"}`}>
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${isLight ? "from-neutral-950 to-neutral-700" : "from-white to-neutral-400"}`}>3.4 Years</span>
            </span>
            <span className={`text-[11px] font-outfit ${isLight ? "text-neutral-500" : "text-neutral-400"}`}>
              Full-time contract & product delivery (March 2023 - Present)
            </span>
          </div>

          {/* Stat 2 */}
          <div className={`border rounded-3xl p-6 relative overflow-hidden transition-all duration-300 group ${
            isLight ? "bg-fuchsia-50/15 border-fuchsia-100/70" : "bg-neutral-900/25 border-neutral-850"
          }`}>
            <div className="absolute top-0 right-0 p-4 opacity-10 text-purple-500 group-hover:scale-110 transition-transform">
              <Briefcase size={48} />
            </div>
            <span className="text-xs font-mono uppercase tracking-wider text-purple-400 block mb-2">Campaign Deliverables</span>
            <span className={`text-3xl font-outfit font-black tracking-tight block mb-1 ${isLight ? "text-neutral-900" : "text-white"}`}>
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${isLight ? "from-neutral-950 to-neutral-700" : "from-white to-neutral-400"}`}>50+ Templates</span>
            </span>
            <span className={`text-[11px] font-outfit ${isLight ? "text-neutral-500" : "text-neutral-400"}`}>
              Bespoke HTML/MJML email builds scoring perfect compatibility.
            </span>
          </div>

          {/* Stat 3 */}
          <div className={`border rounded-3xl p-6 relative overflow-hidden transition-all duration-300 group ${
            isLight ? "bg-fuchsia-50/15 border-fuchsia-100/70" : "bg-neutral-900/25 border-neutral-850"
          }`}>
            <div className="absolute top-0 right-0 p-4 opacity-10 text-indigo-500 group-hover:scale-110 transition-transform">
              <MapPin size={48} />
            </div>
            <span className="text-xs font-mono uppercase tracking-wider text-indigo-400 block mb-2">Global Deployments</span>
            <span className={`text-3xl font-outfit font-black tracking-tight block mb-1 ${isLight ? "text-neutral-900" : "text-white"}`}>
              <span className={`text-transparent bg-clip-text bg-gradient-to-r ${isLight ? "from-neutral-950 to-neutral-700" : "from-white to-neutral-400"}`}>6+ Live Sites</span>
            </span>
            <span className={`text-[11px] font-outfit ${isLight ? "text-neutral-500" : "text-neutral-400"}`}>
              Production launches across India, Canada, Dubai, and UAE hubs.
            </span>
          </div>

        </div>

        {/* Central Tracer Timeline Column Container */}
        <div className="relative w-full">
          
          {/* The Scroll-Reactive Vertical Tracer Beam (glowing path) */}
          <div className={`absolute top-0 bottom-0 w-[2px] -translate-x-1/2 left-4 md:left-1/2 transition-colors duration-500 ${
            isLight ? "bg-neutral-200" : "bg-neutral-850"
          }`}>
            {/* The active tracer path overlay */}
            <div 
              style={{ height: `${scrollProgress * 100}%` }}
              className="absolute top-0 left-0 w-full bg-gradient-to-b from-fuchsia-500 via-purple-500 to-indigo-600 shadow-[0_0_10px_rgba(168,85,247,0.5)]"
            />
            {/* Tracer lead node bulb */}
            <div 
              style={{ top: `${scrollProgress * 100}%` }}
              className="absolute left-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 rounded-full bg-white border-[3px] border-fuchsia-500 shadow-[0_0_15px_rgba(217,70,239,0.85)] z-20 transition-all duration-75"
            />
          </div>

          {/* Timeline Cards Grid */}
          <div className="space-y-12 md:space-y-20">
            {milestones.map((mil, idx) => {
              const isEven = idx % 2 === 0;

              return (
                <TimelineItem 
                  key={mil.chapter}
                  mil={mil}
                  isEven={isEven}
                  isLight={isLight}
                  index={idx}
                />
              );
            })}
          </div>

        </div>

      </div>
    </section>
  );
}

/* Individual Chrono Item Component utilizing intersection trigger and custom layout offsets */
interface TimelineItemProps {
  key?: React.Key | string;
  mil: Milestone;
  isLight: boolean;
  isEven: boolean;
  index: number;
}

function TimelineItem({ mil, isLight, isEven, index }: TimelineItemProps) {
  const itemRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(itemRef, { once: true, amount: 0.25 });

  return (
    <div
      ref={itemRef}
      className={`relative w-full flex flex-col md:flex-row items-stretch ${
        isEven ? "md:flex-row-reverse" : ""
      }`}
    >
      {/* Side Content Box: Milestone card */}
      <div className="w-full md:w-[46%] pl-10 md:pl-0">
        <motion.div
          initial={{ opacity: 0, x: isEven ? 30 : -30, y: 15 }}
          animate={isInView ? { opacity: 1, x: 0, y: 0 } : {}}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className={`border rounded-3xl p-6 md:p-8 relative transition-all duration-300 hover:scale-[1.01] hover:border-fuchsia-800/30 group ${
            isLight
              ? "bg-white border-neutral-200 hover:shadow-[0_10px_25px_rgba(168,85,247,0.06)]"
              : "bg-neutral-900/30 border-neutral-850 hover:bg-neutral-900/50"
          }`}
        >
          {/* Ambient card spotlight glow */}
          <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-500/1 to-transparent pointer-events-none rounded-3xl" />
          
          <div className="flex items-center justify-between gap-4 mb-3 flex-wrap">
            <span className="text-[10px] font-mono uppercase tracking-widest text-fuchsia-400 font-semibold">
              {mil.chapter}
            </span>
            <span className={`text-[10px] font-mono border px-2.5 py-0.5 rounded-full inline-block transition-colors duration-500 ${
              isLight ? "bg-neutral-100 border-neutral-250 text-neutral-600" : "bg-neutral-950 border-neutral-850 text-neutral-500"
            }`}>
              {mil.duration}
            </span>
          </div>

          <h3 className={`text-lg font-bold font-outfit mb-1 transition-colors ${
            isLight ? "text-neutral-900" : "text-white"
          }`}>
            {mil.title}
          </h3>

          <p className="text-xs text-purple-400 font-medium font-outfit mb-4 flex items-center gap-1.5">
            <Briefcase size={12} /> {mil.role} <span className="text-neutral-600">•</span> <MapPin size={10} className="text-neutral-500" /> <span className="text-neutral-500 font-normal">{mil.location}</span>
          </p>

          <p className={`text-xs font-outfit leading-relaxed mb-6 transition-colors ${
            isLight ? "text-neutral-600" : "text-neutral-400"
          }`}>
            {mil.desc}
          </p>

          {/* List of achievements */}
          <div className="space-y-2.5 mb-6">
            {mil.points.map((pt, pIdx) => (
              <div key={pIdx} className="flex items-start space-x-2 text-xs font-outfit leading-relaxed">
                <ShieldCheck size={14} className="text-fuchsia-500 shrink-0 mt-0.5" />
                <span className={isLight ? "text-neutral-700" : "text-neutral-300"}>{pt}</span>
              </div>
            ))}
          </div>

          {/* Tech tags list */}
          <div className="flex flex-wrap gap-1.5 border-t pt-4 select-none border-neutral-850/50">
            {mil.tech.map((t) => (
              <span
                key={t}
                className={`text-[9px] font-mono px-2 py-0.5 rounded border transition-colors duration-500 ${
                  isLight
                    ? "text-neutral-600 bg-neutral-100 border-neutral-200"
                    : "text-neutral-400 bg-neutral-950/40 border-neutral-850"
                }`}
              >
                {t}
              </span>
            ))}
          </div>

        </motion.div>
      </div>

      {/* Spacing alignment node representing the center junction */}
      <div className="absolute left-4 md:left-1/2 -translate-x-1/2 w-0 h-full flex items-center justify-center z-10">
        <motion.div
          initial={{ scale: 0 }}
          animate={isInView ? { scale: 1 } : {}}
          transition={{ type: "spring", stiffness: 300, damping: 20, delay: 0.15 }}
          className={`w-3.5 h-3.5 rounded-full border-2 border-fuchsia-500 transition-colors duration-300 ${
            isInView ? "bg-fuchsia-500 shadow-[0_0_10px_rgba(217,70,239,0.8)]" : isLight ? "bg-white" : "bg-neutral-900"
          }`}
        />
      </div>

      {/* Spacing placeholder column for layout matching */}
      <div className="hidden md:block w-[46%]" />
    </div>
  );
}
