import React, { useState, useEffect, useRef, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, Send, CheckCircle2, AlertCircle, User, MessageSquare, Terminal } from "lucide-react";
import AegisChatOverlay from "./AegisChatOverlay";

interface ContactSectionProps {
  theme?: "light" | "dark";
  onSuccess?: () => void;
}

type AegisState = "idle" | "focus" | "typing" | "submitting" | "success";

export default function ContactSection({ theme = "dark", onSuccess }: ContactSectionProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const faceContainerRef = useRef<HTMLDivElement>(null);
  
  // Form States
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [formStatus, setFormStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  // Aegis (AI Watcher) state
  const [aegisState, setAegisState] = useState<AegisState>("idle");
  const [isBlinking, setIsBlinking] = useState(false);

  const isLight = theme === "light";

  // Physics animation values using refs to bypass React re-renders at 60fps
  const mouseRef = useRef({ x: 0, y: 0 });
  const facePosRef = useRef({ x: 0, y: 0, w: 0, h: 0 });
  const currentEyeRef = useRef({ x: 0, y: 0 });
  const currentHeadRef = useRef({ x: 0, y: 0 });

  // Update mouse position coordinates relative to viewport
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Solve tracking offsets with spring damping physics inside requestAnimationFrame loop
  useEffect(() => {
    let animId: number;

    const solvePhysics = () => {
      const faceEl = faceContainerRef.current;
      if (!faceEl) {
        animId = requestAnimationFrame(solvePhysics);
        return;
      }

      // Read bounding dimensions
      const rect = faceEl.getBoundingClientRect();
      facePosRef.current.x = rect.left + rect.width / 2;
      facePosRef.current.y = rect.top + rect.height / 2;
      facePosRef.current.w = rect.width;
      facePosRef.current.h = rect.height;

      let targetX = 0;
      let targetY = 0;

      if (aegisState === "submitting") {
        // Spin target in circle
        const angle = Date.now() * 0.012;
        targetX = Math.cos(angle) * 12;
        targetY = Math.sin(angle) * 12;
      } else if (aegisState === "success") {
        // Hold still
        targetX = 0;
        targetY = 0;
      } else if (aegisState === "focus") {
        // Look downward
        targetX = -3;
        targetY = 13;
      } else if (aegisState === "typing") {
        // Subtle rapid typing vibration
        targetX = (Math.random() - 0.5) * 4;
        targetY = 10;
      } else {
        // Idle tracking
        const dx = mouseRef.current.x - facePosRef.current.x;
        const dy = mouseRef.current.y - facePosRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 5) {
          const maxLook = 14;
          const angle = Math.atan2(dy, dx);
          // Scale look distance based on proximity, clamping at maxLook
          const lookDist = Math.min(maxLook, dist * 0.06);
          targetX = Math.cos(angle) * lookDist;
          targetY = Math.sin(angle) * lookDist;
        }
      }

      // Solve spring equations: current += (target - current) * damping
      currentEyeRef.current.x += (targetX - currentEyeRef.current.x) * 0.14;
      currentEyeRef.current.y += (targetY - currentEyeRef.current.y) * 0.14;

      // Parallax head movement (half of eye offset)
      currentHeadRef.current.x += (targetX * 0.45 - currentHeadRef.current.x) * 0.09;
      currentHeadRef.current.y += (targetY * 0.45 - currentHeadRef.current.y) * 0.09;

      // Apply coordinates directly to CSS custom properties on container
      faceEl.style.setProperty("--aegis-eye-x", `${currentEyeRef.current.x}px`);
      faceEl.style.setProperty("--aegis-eye-y", `${currentEyeRef.current.y}px`);
      faceEl.style.setProperty("--aegis-head-x", `${currentHeadRef.current.x}px`);
      faceEl.style.setProperty("--aegis-head-y", `${currentHeadRef.current.y}px`);

      animId = requestAnimationFrame(solvePhysics);
    };

    solvePhysics();
    return () => cancelAnimationFrame(animId);
  }, [aegisState]);

  // Periodic random blinking loop
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const runBlink = () => {
      if (aegisState !== "success" && aegisState !== "submitting") {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 160);
      }
      const nextDelay = 3000 + Math.random() * 4000; // blink every 3-7 seconds
      timer = setTimeout(runBlink, nextDelay);
    };

    timer = setTimeout(runBlink, 4000);
    return () => clearTimeout(timer);
  }, [aegisState]);

  // Handle message submissions
  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setErrorMessage("");

    if (!name || !email || !message) {
      setErrorMessage("All fields are required. Please check your inputs.");
      setFormStatus("error");
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage("Please enter a valid email address.");
      setFormStatus("error");
      return;
    }

    setFormStatus("submitting");
    setAegisState("submitting");

    // Save message locally to database logs
    setTimeout(() => {
      try {
        const existingMessages = localStorage.getItem("portfolio_contacts") || "[]";
        const contacts = JSON.parse(existingMessages);
        contacts.push({
          name,
          email,
          message,
          timestamp: new Date().toISOString(),
        });
        localStorage.setItem("portfolio_contacts", JSON.stringify(contacts));

        // Sync leads count representation in parent callback
        if (onSuccess) {
          onSuccess();
        }

        setFormStatus("success");
        setAegisState("success");
        setName("");
        setEmail("");
        setMessage("");

        // Reset state after success duration
        setTimeout(() => {
          setFormStatus("idle");
          setAegisState("idle");
        }, 5000);

      } catch (err) {
        setErrorMessage("Local write failed. Please try again.");
        setFormStatus("error");
        setAegisState("idle");
      }
    }, 1800);
  };

  return (
    <section
      id="contact"
      ref={containerRef}
      className={`relative w-full py-24 border-t overflow-hidden transition-colors duration-500 ${
        isLight ? "bg-white border-neutral-200 text-neutral-800" : "bg-[#030303] border-neutral-900/60 text-white"
      }`}
    >
      {/* Decorative ambient visual filters */}
      <div className="absolute left-1/4 top-1/4 w-[35vw] h-[35vw] rounded-full bg-indigo-500/3 blur-[110px] pointer-events-none" />
      <div className="absolute right-1/4 bottom-1/4 w-[30vw] h-[30vw] rounded-full bg-fuchsia-500/4 blur-[100px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-12 md:px-24 relative z-10">
        
        {/* Title Block */}
        <div className="mb-16 text-left">
          <span className={`text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full border mb-4 inline-block transition-colors duration-500 ${
            isLight
              ? "text-fuchsia-700 bg-fuchsia-50 border-fuchsia-100/60"
              : "text-fuchsia-500 bg-fuchsia-950/20 border-fuchsia-800/20"
          }`}>
            Get In Touch
          </span>
          <h2 className="text-4xl sm:text-5xl font-outfit font-black tracking-tight uppercase leading-none">
            Let's build{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-purple-400 drop-shadow-[0_0_15px_rgba(217,70,239,0.25)]">
              something epic
            </span>
          </h2>
          <p className={`text-xs md:text-sm font-outfit mt-4 max-w-lg leading-relaxed ${isLight ? "text-neutral-500" : "text-neutral-400"}`}>
            Drop your project details, template requirements, or open roles below. Aegis (our AI Watcher) is monitoring inputs.
          </p>
        </div>

        {/* 2-Column Grid */}
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
          
          {/* Left Column: Form */}
          <div className="w-full lg:max-w-[48%] relative group">
            {/* Background Glow */}
            <div className={`absolute -inset-0.5 bg-gradient-to-r from-fuchsia-600 to-purple-600 rounded-3xl blur-xl transition-all duration-500 ${
              isLight ? "opacity-5 group-hover:opacity-10" : "opacity-15 group-hover:opacity-20"
            }`} />

            <div className={`relative backdrop-blur-xl rounded-3xl p-6 md:p-8 transition-colors duration-500 border ${
              isLight
                ? "bg-white/80 border-fuchsia-100/80 shadow-[0_10px_30px_rgba(168,85,247,0.04)]"
                : "bg-neutral-950/70 border-neutral-850 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
            }`}>
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Name */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block">Name</label>
                  <div className={`relative flex items-center rounded-xl px-3 py-2 border transition-all ${
                    isLight
                      ? "bg-neutral-50 border-neutral-200 focus-within:border-fuchsia-500 focus-within:bg-white"
                      : "bg-neutral-950 border-neutral-850 focus-within:border-fuchsia-500/60 focus-within:bg-neutral-900"
                  }`}>
                    <User size={13} className="text-neutral-500 mr-2 shrink-0" />
                    <input
                      type="text"
                      placeholder="your name"
                      value={name}
                      onFocus={() => setAegisState("focus")}
                      onBlur={() => setAegisState("idle")}
                      onChange={(e) => {
                        setName(e.target.value);
                        setAegisState(e.target.value ? "typing" : "focus");
                      }}
                      className={`w-full bg-transparent text-xs focus:outline-none focus:ring-0 transition-colors ${
                        isLight ? "text-neutral-900 placeholder-neutral-400" : "text-white placeholder-neutral-600"
                      }`}
                      disabled={formStatus === "submitting" || formStatus === "success"}
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block">Email Address</label>
                  <div className={`relative flex items-center rounded-xl px-3 py-2 border transition-all ${
                    isLight
                      ? "bg-neutral-50 border-neutral-200 focus-within:border-fuchsia-500 focus-within:bg-white"
                      : "bg-neutral-950 border-neutral-850 focus-within:border-fuchsia-500/60 focus-within:bg-neutral-900"
                  }`}>
                    <Mail size={13} className="text-neutral-500 mr-2 shrink-0" />
                    <input
                      type="email"
                      placeholder="your.email@example.com"
                      value={email}
                      onFocus={() => setAegisState("focus")}
                      onBlur={() => setAegisState("idle")}
                      onChange={(e) => {
                        setEmail(e.target.value);
                        setAegisState(e.target.value ? "typing" : "focus");
                      }}
                      className={`w-full bg-transparent text-xs focus:outline-none focus:ring-0 transition-colors ${
                        isLight ? "text-neutral-900 placeholder-neutral-400" : "text-white placeholder-neutral-600"
                      }`}
                      disabled={formStatus === "submitting" || formStatus === "success"}
                    />
                  </div>
                </div>

                {/* Message */}
                <div className="space-y-1.5 text-left">
                  <label className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block">Project Description</label>
                  <div className={`relative flex items-start rounded-xl px-3 py-2.5 border transition-all ${
                    isLight
                      ? "bg-neutral-50 border-neutral-200 focus-within:border-fuchsia-500 focus-within:bg-white"
                      : "bg-neutral-950 border-neutral-850 focus-within:border-fuchsia-500/60 focus-within:bg-neutral-900"
                  }`}>
                    <MessageSquare size={13} className="text-neutral-500 mr-2 shrink-0 mt-1" />
                    <textarea
                      placeholder="describe details or query..."
                      value={message}
                      onFocus={() => setAegisState("focus")}
                      onBlur={() => setAegisState("idle")}
                      onChange={(e) => {
                        setMessage(e.target.value);
                        setAegisState(e.target.value ? "typing" : "focus");
                      }}
                      rows={4}
                      className={`w-full bg-transparent text-xs focus:outline-none focus:ring-0 resize-none transition-colors ${
                        isLight ? "text-neutral-900 placeholder-neutral-400" : "text-white placeholder-neutral-600"
                      }`}
                      disabled={formStatus === "submitting" || formStatus === "success"}
                    />
                  </div>
                </div>

                {/* Feedback */}
                <AnimatePresence mode="wait">
                  {formStatus === "error" && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center space-x-2 text-red-400/90 text-xs font-outfit"
                    >
                      <AlertCircle size={12} className="shrink-0" />
                      <span>{errorMessage}</span>
                    </motion.div>
                  )}

                  {formStatus === "success" && (
                    <motion.div
                      initial={{ opacity: 0, y: -5 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-center space-x-2 text-green-400 text-xs font-outfit"
                    >
                      <CheckCircle2 size={12} className="shrink-0" />
                      <span>Form logged! Message registered inside Lead Hub.</span>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Submit button */}
                <button
                  type="submit"
                  disabled={formStatus === "submitting" || formStatus === "success"}
                  className={`w-full py-3 px-5 rounded-xl border font-outfit text-xs font-medium tracking-wide flex items-center justify-center space-x-2 shadow-sm transition-all cursor-pointer ${
                    formStatus === "success"
                      ? "bg-green-600 border-green-500 text-white"
                      : formStatus === "submitting"
                      ? "bg-neutral-800 border-neutral-800 text-neutral-400 cursor-not-allowed"
                      : isLight
                      ? "bg-fuchsia-600 border-fuchsia-500 hover:bg-fuchsia-500 text-white hover:shadow-[0_4px_12px_rgba(217,70,239,0.25)]"
                      : "bg-neutral-950 hover:bg-fuchsia-950/20 hover:border-fuchsia-900/30 text-white border-neutral-850 shadow-[0_0_12px_rgba(168,85,247,0.03)]"
                  }`}
                >
                  {formStatus === "submitting" ? (
                    <div className="w-4 h-4 rounded-full border-2 border-neutral-400 border-t-white animate-spin" />
                  ) : (
                    <>
                      <span>Submit Message</span>
                      <Send size={11} strokeWidth={2.5} />
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>

          {/* Right Column: Aegis Watcher */}
          <div className="w-full lg:max-w-[48%] flex flex-col items-center justify-center relative">
            <div 
              ref={faceContainerRef}
              className={`relative w-full aspect-square max-w-[400px] rounded-3xl border flex items-center justify-center transition-all ${
                isLight
                  ? "bg-neutral-50/50 border-neutral-250 shadow-sm"
                  : "bg-neutral-950/20 border-neutral-850"
              }`}
              style={{
                // Set default custom properties
                "--aegis-eye-x": "0px",
                "--aegis-eye-y": "0px",
                "--aegis-head-x": "0px",
                "--aegis-head-y": "0px",
              } as React.CSSProperties}
            >
              
              {/* Aegis vector illustration */}
              <svg 
                className="w-4/5 h-4/5 z-10 select-none pointer-events-none overflow-visible"
                viewBox="0 0 300 300" 
                fill="none" 
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Visor glow backing */}
                <circle cx="150" cy="150" r="100" fill={
                  aegisState === "success" 
                    ? "rgba(74, 222, 128, 0.05)" 
                    : aegisState === "submitting"
                    ? "rgba(168, 85, 247, 0.08)"
                    : "rgba(217, 70, 239, 0.03)"
                } filter="blur(30px)" />
                
                {/* Floating Head Plate Group (Parallax shifts) */}
                <g style={{ transform: "translate(var(--aegis-head-x), var(--aegis-head-y))", transition: "transform 0.08s ease" }}>
                  
                  {/* Antennas/Ears */}
                  <rect x="35" y="130" width="10" height="40" rx="5" fill={isLight ? "#e5e5e7" : "#1f1f23"} stroke={isLight ? "#d1d1d6" : "#2e2e34"} strokeWidth="2" />
                  <rect x="255" y="130" width="10" height="40" rx="5" fill={isLight ? "#e5e5e7" : "#1f1f23"} stroke={isLight ? "#d1d1d6" : "#2e2e34"} strokeWidth="2" />
                  <circle cx="40" cy="130" r="3" fill="#d946ef" className={aegisState === "success" ? "fill-green-400" : aegisState === "submitting" ? "animate-ping fill-fuchsia-500" : "animate-pulse"} />
                  <circle cx="260" cy="130" r="3" fill="#a855f7" className={aegisState === "success" ? "fill-green-400" : aegisState === "submitting" ? "animate-ping fill-purple-500" : "animate-pulse"} />

                  {/* Helmet/Face Shield outer */}
                  <rect x="50" y="85" width="200" height="130" rx="55" fill={isLight ? "#ffffff" : "#0f0f13"} stroke={isLight ? "#e5e5e7" : "#252529"} strokeWidth="3" />
                  <rect x="58" y="93" width="184" height="114" rx="47" fill={isLight ? "#fafafc" : "#07070a"} />

                  {/* Dark Visor plate */}
                  <rect x="75" y="110" width="150" height="80" rx="35" fill="#000" stroke={
                    aegisState === "success" 
                      ? "rgba(74, 222, 128, 0.4)" 
                      : aegisState === "submitting" 
                      ? "rgba(168, 85, 247, 0.4)"
                      : "rgba(217, 70, 239, 0.2)"
                  } strokeWidth="1.5" />
                  
                  {/* Visor internal reflections */}
                  <path d="M 85 125 A 3 3 0 0 1 115 125" stroke="rgba(255, 255, 255, 0.08)" strokeWidth="1.5" strokeLinecap="round" />

                  {/* Eye Sockets */}
                  <g>
                    {/* Left Eye */}
                    <circle cx="120" cy="145" r="20" fill="#0c0c0e" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" />
                    {/* Right Eye */}
                    <circle cx="180" cy="145" r="20" fill="#0c0c0e" stroke="rgba(255, 255, 255, 0.02)" strokeWidth="1" />
                  </g>

                  {/* Active Irises Group (Blink control & Offset solve) */}
                  <g style={{ opacity: isBlinking ? 0 : 1, transition: "opacity 0.05s ease" }}>
                    
                    {aegisState === "success" ? (
                      // Smile Eyes
                      <g>
                        <path d="M 108 148 Q 120 133, 132 148" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                        <path d="M 168 148 Q 180 133, 192 148" stroke="#4ade80" strokeWidth="3.5" strokeLinecap="round" fill="none" />
                      </g>
                    ) : aegisState === "submitting" ? (
                      // Loading Spinning visors
                      <g style={{ transformOrigin: "150px 145px", animation: "spin 2s linear infinite" }}>
                        <circle cx="120" cy="145" r="10" stroke="url(#spinGrad)" strokeWidth="3.5" fill="none" strokeDasharray="30 15" />
                        <circle cx="180" cy="145" r="10" stroke="url(#spinGrad)" strokeWidth="3.5" fill="none" strokeDasharray="30 15" />
                      </g>
                    ) : (
                      // Standard tracking irises
                      <g style={{ transform: "translate(var(--aegis-eye-x), var(--aegis-eye-y))", transition: "transform 0.08s ease" }}>
                        {/* Left Pupil */}
                        <circle cx="120" cy="145" r="9" fill={aegisState === "focus" || aegisState === "typing" ? "#a855f7" : "#d946ef"} />
                        <circle cx="120" cy="145" r="4" fill="#ffffff" />
                        
                        {/* Right Pupil */}
                        <circle cx="180" cy="145" r="9" fill={aegisState === "focus" || aegisState === "typing" ? "#a855f7" : "#d946ef"} />
                        <circle cx="180" cy="145" r="4" fill="#ffffff" />
                      </g>
                    )}
                  </g>

                  {/* Horizontal blink lid overlay */}
                  <g style={{ opacity: isBlinking ? 1 : 0, transition: "opacity 0.05s ease" }}>
                    <line x1="108" y1="145" x2="132" y2="145" stroke={isLight ? "#e5e5e7" : "#ffffff"} strokeWidth="3.5" strokeLinecap="round" />
                    <line x1="168" y1="145" x2="192" y2="145" stroke={isLight ? "#e5e5e7" : "#ffffff"} strokeWidth="3.5" strokeLinecap="round" />
                  </g>

                </g>
              </svg>

              {/* Holographic grid nodes overlay */}
              <div className={`absolute inset-8 rounded-full border border-dashed pointer-events-none transition-colors duration-500 ${
                isLight ? "border-neutral-200/50" : "border-neutral-900/10"
              }`} />
              
              {/* Bottom tag prompt */}
              <div className={`absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 pointer-events-none font-mono text-[9px] uppercase tracking-widest px-3 py-1.5 rounded-full border transition-all duration-500 ${
                isLight
                  ? "bg-white/80 border-neutral-200 text-neutral-400 shadow-sm"
                  : "bg-neutral-950/80 border-neutral-800 text-neutral-500"
              }`}>
                <Terminal size={10} className="animate-pulse" />
                <span>Aegis Watcher • Tracking Eye Focus</span>
              </div>
            </div>

            {/* Talk with Aegis trigger button */}
            <motion.button
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setIsChatOpen(true)}
              className={`mt-6 px-6 py-3 rounded-full border font-outfit text-xs font-semibold tracking-wide flex items-center space-x-2 shadow-sm transition-all cursor-pointer ${
                isLight
                  ? "bg-fuchsia-600 border-fuchsia-500 hover:bg-fuchsia-500 text-white hover:shadow-[0_4px_12px_rgba(217,70,239,0.25)]"
                  : "bg-neutral-950 hover:bg-fuchsia-950/25 hover:border-fuchsia-900/30 text-white border-neutral-850 shadow-[0_0_15px_rgba(168,85,247,0.05)]"
              }`}
            >
              <MessageSquare size={13} className="text-fuchsia-400 shrink-0" />
              <span>Talk with Aegis AI</span>
            </motion.button>
          </div>

        </div>

      </div>

      {/* SVG Definitions */}
      <svg className="absolute w-0 h-0">
        <defs>
          <linearGradient id="spinGrad" x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#d946ef" />
            <stop offset="1" stopColor="#3b82f6" />
          </linearGradient>
        </defs>
      </svg>

      {/* Fullscreen interactive AI Aegis overlay */}
      <AegisChatOverlay isOpen={isChatOpen} onClose={() => setIsChatOpen(false)} theme={theme} />
    </section>
  );
}
