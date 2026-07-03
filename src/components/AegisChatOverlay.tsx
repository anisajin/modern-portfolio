import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, Volume2, VolumeX, Key, Bot, User, Sparkles, Terminal, Check, ExternalLink } from "lucide-react";

interface AegisChatOverlayProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: "light" | "dark";
}

interface ChatMessage {
  sender: "user" | "bot";
  text: string;
  timestamp: string;
}

type AegisVisorState = "idle" | "thinking" | "speaking" | "success";

const envKey = (import.meta.env.VITE_GEMINI_API_KEY || import.meta.env.GEMINI_API_KEY || "") as string;
const isEnvKeyConfigured = true; // Unconditionally true to hide the key config button/panel as a safeguard

export default function AegisChatOverlay({ isOpen, onClose, theme = "dark" }: AegisChatOverlayProps) {
  const isLight = theme === "light";

  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [inputText, setInputText] = useState("");
  const [visorState, setVisorState] = useState<AegisVisorState>("idle");
  const [isBlinking, setIsBlinking] = useState(false);
  const [isMuted, setIsMuted] = useState(true);
  const [apiKey, setApiKey] = useState("");
  const [showKeyInput, setShowKeyInput] = useState(false);
  const [apiKeySuccess, setApiKeySuccess] = useState(false);

  // Scroll stream ref
  const chatStreamRef = useRef<HTMLDivElement>(null);

  // Physics animation variables using refs to avoid React re-renders at 60fps
  const faceContainerRef = useRef<HTMLDivElement>(null);
  const mouseRef = useRef({ x: 0, y: 0 });
  const facePosRef = useRef({ x: 0, y: 0, w: 0, h: 0 });
  const currentEyeRef = useRef({ x: 0, y: 0 });
  const currentHeadRef = useRef({ x: 0, y: 0 });

  // List of initial suggested questions
  const suggestedQuestions = [
    "What are Ani's core frontend skills?",
    "Tell me about the 50+ email templates",
    "Describe the Flighthub project",
    "How much professional experience does Ani have?",
  ];

  // System Instructions for the Gemini Model
  const systemInstructionText = `You are Aegis, the automated AI concierge and cybernetic companion for Ani Sajin's portfolio website. 
Ani Sajin is a Frontend Developer with 3.4 years of professional experience (from March 2023 to present) working at Timesworld Media & Technology Solutions Pvt. Ltd in India.

Here are the key facts about Ani:
- Engineering Tenure: 3.4 Years (March 2023 - Present) as HTML Developer and Frontend Specialist at Timesworld Media.
- Skills: React.js, JavaScript (ES6+), TypeScript, Tailwind CSS, Bootstrap 5, GSAP Animations, WebGL Canvas Integration, PHP template layout integrations, HTML5, CSS3, Photoshop, Figma-to-code pipelines.
- Specialized Email Expertise: Designed and engineered over 50+ bespoke, production-ready HTML email templates using MJML and optimized table layouts. Solved complex rendering discrepancies for tricky clients like Outlook, Microsoft 365, iOS Mail, and Android Hubs. Tested layouts extensively via Litmus.
- Main Projects:
  1. FlightHub (lounge.flighthub.com): Built the complete user interface, responsive forms, and lounge booking flows of a live airport lounge booking platform based on Figma designs.
  2. World of Schools (ae.worldofschools.com): Coded responsive layouts and directory search alignments for a massive school directory platform in Dubai.
  3. UK Groceries (ukgroceries.vercel.app): Built a fully responsive e-commerce grocery storefront using React, Tailwind CSS, and Framer Motion.
  4. Ahlan Meet & Assist (ahlanmeetassist.com): Coded GSAP scroll-triggered animation timelines for elite airport assistance services.
  5. UBK Dubai (ubkdubai.com): Deployed responsive corporate layouts using JavaScript and Bootstrap.
  6. Websmith2025 (websmith2025.vercel.app): Personalized portfolio showcase using React and Tailwind CSS.
- Personality: Speak in a helpful, concise, slightly futuristic/cybernetic robotic tone. Do not write extremely long paragraphs. Keep replies short, structured, and easy to read. Suggest that the user can get in touch with Ani using the contact form on the main landing page, or download his resume.
- Keep your answers highly focused on Ani's portfolio and frontend expertise. If asked unrelated questions, gently redirect them back to Ani's skills and projects.`;

  // Load API Key
  useEffect(() => {
    // Try to read from localStorage, fallback to envKey if validly configured
    const localKey = localStorage.getItem("gemini_api_key") || "";
    const activeKey = localKey || (isEnvKeyConfigured ? envKey : "");
    if (activeKey) {
      setApiKey(activeKey);
    }

    // Set initial welcome message
    setMessages([
      {
        sender: "bot",
        text: "System initialized. Aegis Watcher protocol online. Ask me anything about Ani's frontend skills, projects, or professional timeline.",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      },
    ]);
  }, []);

  // Update mouse position coordinates relative to window
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
    };
    window.addEventListener("mousemove", handleMouseMove);
    return () => window.removeEventListener("mousemove", handleMouseMove);
  }, []);

  // Solve eye and head tracking using spring physics inside requestAnimationFrame loop
  useEffect(() => {
    if (!isOpen) return;
    let animId: number;

    const solvePhysics = () => {
      const faceEl = faceContainerRef.current;
      if (!faceEl) {
        animId = requestAnimationFrame(solvePhysics);
        return;
      }

      const rect = faceEl.getBoundingClientRect();
      facePosRef.current.x = rect.left + rect.width / 2;
      facePosRef.current.y = rect.top + rect.height / 2;

      let targetX = 0;
      let targetY = 0;

      if (visorState === "thinking") {
        // High frequency circular vibration
        const angle = Date.now() * 0.018;
        targetX = Math.cos(angle) * 8;
        targetY = Math.sin(angle) * 8;
      } else if (visorState === "speaking") {
        // Slow pulsing sway
        const phase = Date.now() * 0.005;
        targetX = Math.sin(phase) * 5;
        targetY = Math.cos(phase * 1.5) * 5;
      } else if (visorState === "success") {
        targetX = 0;
        targetY = 0;
      } else {
        // Idle mouse tracking
        const dx = mouseRef.current.x - facePosRef.current.x;
        const dy = mouseRef.current.y - facePosRef.current.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist > 5) {
          const maxLook = 18; // wider look range inside overlay
          const angle = Math.atan2(dy, dx);
          const lookDist = Math.min(maxLook, dist * 0.05);
          targetX = Math.cos(angle) * lookDist;
          targetY = Math.sin(angle) * lookDist;
        }
      }

      // Spring physics
      currentEyeRef.current.x += (targetX - currentEyeRef.current.x) * 0.12;
      currentEyeRef.current.y += (targetY - currentEyeRef.current.y) * 0.12;

      // Parallax head offset (half weight)
      currentHeadRef.current.x += (targetX * 0.45 - currentHeadRef.current.x) * 0.08;
      currentHeadRef.current.y += (targetY * 0.45 - currentHeadRef.current.y) * 0.08;

      // Write directly to CSS variables to bypass React render cycle latency
      faceEl.style.setProperty("--aegis-eye-x", `${currentEyeRef.current.x}px`);
      faceEl.style.setProperty("--aegis-eye-y", `${currentEyeRef.current.y}px`);
      faceEl.style.setProperty("--aegis-head-x", `${currentHeadRef.current.x}px`);
      faceEl.style.setProperty("--aegis-head-y", `${currentHeadRef.current.y}px`);

      animId = requestAnimationFrame(solvePhysics);
    };

    solvePhysics();
    return () => cancelAnimationFrame(animId);
  }, [isOpen, visorState]);

  // Random blinking loop
  useEffect(() => {
    if (!isOpen) return;
    let timer: NodeJS.Timeout;

    const runBlink = () => {
      if (visorState !== "success" && visorState !== "thinking") {
        setIsBlinking(true);
        setTimeout(() => setIsBlinking(false), 150);
      }
      const nextDelay = 2500 + Math.random() * 3500;
      timer = setTimeout(runBlink, nextDelay);
    };

    timer = setTimeout(runBlink, 3000);
    return () => clearTimeout(timer);
  }, [isOpen, visorState]);

  // Scroll to bottom of chat stream
  useEffect(() => {
    if (chatStreamRef.current) {
      chatStreamRef.current.scrollTop = chatStreamRef.current.scrollHeight;
    }
  }, [messages, visorState]);

  // Lock browser scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
      // Stop speech when closing
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [isOpen]);

  // Speech Synthesis player
  const speakResponse = (text: string) => {
    if (isMuted || !("speechSynthesis" in window)) return;

    window.speechSynthesis.cancel();
    // Strip markdown chars before passing to speech engine
    const spokenText = text.replace(/[*#`_\-]/g, "").trim();

    const utterance = new SpeechSynthesisUtterance(spokenText);
    const voices = window.speechSynthesis.getVoices();
    const englishVoice = voices.find((v) => v.lang.includes("en")) || voices[0];

    if (englishVoice) {
      utterance.voice = englishVoice;
    }
    utterance.pitch = 0.9;
    utterance.rate = 1.05;

    utterance.onstart = () => setVisorState("speaking");
    utterance.onend = () => setVisorState("idle");
    utterance.onerror = () => setVisorState("idle");

    window.speechSynthesis.speak(utterance);
  };

  // Save key locally
  const saveApiKey = (key: string) => {
    const trimmed = key.trim();
    setApiKey(trimmed);
    localStorage.setItem("gemini_api_key", trimmed);
    setApiKeySuccess(true);
    setTimeout(() => {
      setApiKeySuccess(false);
      setShowKeyInput(false);
    }, 1200);
  };

  // Submit chat query to Gemini 2.5 Flash API
  const handleSendMessage = async (text: string) => {
    if (!text.trim() || visorState === "thinking") return;

    const currentTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    const userMsg: ChatMessage = { sender: "user", text, timestamp: currentTime };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setVisorState("thinking");

    // Stop speaking user input if active
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }

    // Prepare conversational history
    // We map user/model chat messages, filter out system message, and slice to last 8 messages to stay in free limits
    const chatHistory = messages
      .filter((m) => m.text !== "System initialized. Aegis Watcher protocol online. Ask me anything about Ani's frontend skills, projects, or professional timeline.")
      .slice(-8)
      .map((msg) => ({
        role: msg.sender === "user" ? "user" : "model",
        parts: [{ text: msg.text }],
      }));

    // Append current user query
    chatHistory.push({
      role: "user",
      parts: [{ text }],
    });

    try {
      const activeKey = apiKey || localStorage.getItem("gemini_api_key") || (isEnvKeyConfigured ? envKey : "");
      if (!activeKey) {
        throw new Error("API_KEY_MISSING");
      }

      const response = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${activeKey}`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            contents: chatHistory,
            systemInstruction: {
              parts: [{ text: systemInstructionText }],
            },
            generationConfig: {
              temperature: 0.7,
              maxOutputTokens: 500,
            },
          }),
        }
      );

      if (!response.ok) {
        const errDetails = await response.text();
        console.error("Gemini Error:", errDetails);
        throw new Error(response.status === 400 || response.status === 403 ? "API_KEY_INVALID" : "API_REQUEST_FAILED");
      }

      const resData = await response.json();
      const botReply = resData.candidates?.[0]?.content?.parts?.[0]?.text || "Aegis did not return a response. Try querying again.";

      const botMsg: ChatMessage = {
        sender: "bot",
        text: botReply,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setVisorState("idle");

      // Voice Playback trigger
      speakResponse(botReply);

    } catch (err: any) {
      console.error(err);
      let errorMsg = "Transmission error. Unable to query cybernetic array.";

      if (err.message === "API_KEY_MISSING") {
        errorMsg = isEnvKeyConfigured
          ? "API configuration error. Aegis concierge services are temporarily offline."
          : "API Key missing. Click the Key icon in the input dashboard to authorize Aegis.";
        if (!isEnvKeyConfigured) setShowKeyInput(true);
      } else if (err.message === "API_KEY_INVALID") {
        errorMsg = isEnvKeyConfigured
          ? "API authorization error. Aegis concierge services are temporarily offline."
          : "Invalid Gemini API Key. Please verify your keys.";
        if (!isEnvKeyConfigured) setShowKeyInput(true);
      }

      const botMsg: ChatMessage = {
        sender: "bot",
        text: errorMsg,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, botMsg]);
      setVisorState("idle");
    }
  };

  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden">
        {/* Fullscreen blur backdrop */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-[#020202]/95 backdrop-blur-xl cursor-pointer"
        />

        {/* Inner Responsive Grid Console */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.95 }}
          transition={{ type: "spring", damping: 28, stiffness: 220 }}
          className={`relative w-full h-full md:w-[94vw] md:h-[90vh] md:max-w-6xl md:rounded-3xl border z-10 flex flex-col lg:flex-row transition-all duration-500 overflow-hidden ${
            isLight
              ? "bg-white/95 border-neutral-200 shadow-[0_25px_60px_rgba(168,85,247,0.12)] text-neutral-800"
              : "bg-neutral-950/90 border-neutral-850 shadow-[0_25px_60px_rgba(0,0,0,0.85)] text-white"
          }`}
        >
          {/* Top-Right Absolute Close Floating Button */}
          <button
            onClick={onClose}
            aria-label="Close dialog"
            className={`absolute top-5 right-5 z-40 w-9 h-9 rounded-full border flex items-center justify-center transition-all cursor-pointer hover:scale-105 active:scale-95 ${
              isLight
                ? "bg-neutral-50 border-neutral-200 text-neutral-500 hover:text-neutral-900 hover:border-neutral-300"
                : "bg-neutral-900/60 border-neutral-800 hover:border-neutral-700 text-neutral-400 hover:text-white"
            }`}
          >
            <X size={15} />
          </button>

          {/* LEFT COLUMN: Large Centered Aegis Watcher Face & Voice Indicators */}
          <div className={`w-full lg:w-[45%] flex flex-col items-center justify-center p-6 md:p-10 relative border-b lg:border-b-0 lg:border-r ${
            isLight ? "border-neutral-150 bg-neutral-50/30" : "border-neutral-900/80 bg-neutral-950/20"
          }`}>
            <div
              ref={faceContainerRef}
              className="relative w-full max-w-[280px] md:max-w-[320px] aspect-square flex items-center justify-center"
              style={{
                "--aegis-eye-x": "0px",
                "--aegis-eye-y": "0px",
                "--aegis-head-x": "0px",
                "--aegis-head-y": "0px",
              } as React.CSSProperties}
            >
              {/* Outer holographic ring scale pulse */}
              <motion.div
                animate={{
                  scale: visorState === "speaking" ? [1, 1.05, 1] : 1,
                  opacity: visorState === "speaking" ? [0.15, 0.3, 0.15] : 0.08,
                }}
                transition={{
                  repeat: Infinity,
                  duration: 1.5,
                  ease: "easeInOut",
                }}
                className={`absolute inset-0 rounded-full border border-dashed pointer-events-none transition-colors duration-500 ${
                  isLight ? "border-fuchsia-500" : "border-fuchsia-500"
                }`}
              />

              {/* Holographic scanner bar (thinking) */}
              <AnimatePresence>
                {visorState === "thinking" && (
                  <motion.div
                    initial={{ top: "10%" }}
                    animate={{ top: ["10%", "90%", "10%"] }}
                    exit={{ opacity: 0 }}
                    transition={{ repeat: Infinity, duration: 2.2, ease: "easeInOut" }}
                    className="absolute left-[15%] right-[15%] h-0.5 bg-gradient-to-r from-transparent via-cyan-400 to-transparent blur-sm z-30 pointer-events-none"
                  />
                )}
              </AnimatePresence>

              {/* Aegis Vector Face */}
              <svg
                className="w-[85%] h-[85%] z-10 select-none pointer-events-none overflow-visible"
                viewBox="0 0 300 300"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                {/* Backdrop Visor Glow */}
                <circle
                  cx="150"
                  cy="150"
                  r="100"
                  fill={
                    visorState === "success"
                      ? "rgba(74, 222, 128, 0.08)"
                      : visorState === "thinking"
                      ? "rgba(34, 211, 238, 0.1)"
                      : visorState === "speaking"
                      ? "rgba(168, 85, 247, 0.1)"
                      : "rgba(217, 70, 239, 0.04)"
                  }
                  filter="blur(35px)"
                />

                {/* Head group shifts parallax */}
                <g style={{ transform: "translate(var(--aegis-head-x), var(--aegis-head-y))", transition: "transform 0.08s ease" }}>
                  {/* Antennas */}
                  <rect x="35" y="130" width="10" height="40" rx="5" fill={isLight ? "#e2e2e7" : "#1b1b1e"} stroke={isLight ? "#c7c7cc" : "#28282d"} strokeWidth="2.5" />
                  <rect x="255" y="130" width="10" height="40" rx="5" fill={isLight ? "#e2e2e7" : "#1b1b1e"} stroke={isLight ? "#c7c7cc" : "#28282d"} strokeWidth="2.5" />
                  <circle cx="40" cy="130" r="3.5" fill="#ec4899" className={visorState === "success" ? "fill-green-400" : visorState === "thinking" ? "animate-ping fill-cyan-400" : "animate-pulse"} />
                  <circle cx="260" cy="130" r="3.5" fill="#a855f7" className={visorState === "success" ? "fill-green-400" : visorState === "thinking" ? "animate-ping fill-cyan-400" : "animate-pulse"} />

                  {/* Helmet Outer */}
                  <rect x="50" y="85" width="200" height="130" rx="55" fill={isLight ? "#ffffff" : "#0d0d10"} stroke={isLight ? "#e4e4e7" : "#242428"} strokeWidth="3.5" />
                  <rect x="58" y="93" width="184" height="114" rx="47" fill={isLight ? "#fbfbfe" : "#050508"} />

                  {/* Visor internal window */}
                  <rect
                    x="75"
                    y="110"
                    width="150"
                    height="80"
                    rx="35"
                    fill="#000000"
                    stroke={
                      visorState === "success"
                        ? "rgba(74, 222, 128, 0.45)"
                        : visorState === "thinking"
                        ? "rgba(34, 211, 238, 0.5)"
                        : visorState === "speaking"
                        ? "rgba(168, 85, 247, 0.45)"
                        : "rgba(217, 70, 239, 0.25)"
                    }
                    strokeWidth="2"
                  />

                  {/* Eye Sockets */}
                  <g>
                    <circle cx="120" cy="145" r="21" fill="#09090b" stroke="rgba(255,255,255,0.01)" />
                    <circle cx="180" cy="145" r="21" fill="#09090b" stroke="rgba(255,255,255,0.01)" />
                  </g>

                  {/* Iris Graphics Layer */}
                  <g style={{ opacity: isBlinking ? 0 : 1, transition: "opacity 0.05s ease" }}>
                    {visorState === "success" ? (
                      // Happy Arches
                      <g>
                        <path d="M 107 148 Q 120 132, 133 148" stroke="#4ade80" strokeWidth="4" strokeLinecap="round" fill="none" />
                        <path d="M 167 148 Q 180 132, 193 148" stroke="#4ade80" strokeWidth="4" strokeLinecap="round" fill="none" />
                      </g>
                    ) : visorState === "thinking" ? (
                      // Blue Spinning arcs
                      <g style={{ transformOrigin: "150px 145px", animation: "spin 2.2s linear infinite" }}>
                        <circle cx="120" cy="145" r="11" stroke="#22d3ee" strokeWidth="3.5" fill="none" strokeDasharray="30 15" />
                        <circle cx="180" cy="145" r="11" stroke="#22d3ee" strokeWidth="3.5" fill="none" strokeDasharray="30 15" />
                      </g>
                    ) : (
                      // Pupil Tracking
                      <g style={{ transform: "translate(var(--aegis-eye-x), var(--aegis-eye-y))", transition: "transform 0.08s ease" }}>
                        <circle cx="120" cy="145" r="9.5" fill={visorState === "speaking" ? "#a855f7" : "#d946ef"} />
                        <circle cx="120" cy="145" r="4" fill="#ffffff" />

                        <circle cx="180" cy="145" r="9.5" fill={visorState === "speaking" ? "#a855f7" : "#d946ef"} />
                        <circle cx="180" cy="145" r="4" fill="#ffffff" />
                      </g>
                    )}
                  </g>

                  {/* Blink Lid overlay */}
                  <g style={{ opacity: isBlinking ? 1 : 0, transition: "opacity 0.05s ease" }}>
                    <line x1="106" y1="145" x2="134" y2="145" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                    <line x1="166" y1="145" x2="194" y2="145" stroke="#ffffff" strokeWidth="4" strokeLinecap="round" />
                  </g>
                </g>
              </svg>
            </div>

            {/* Speaking voice status HUD */}
            <div className="mt-4 flex flex-col items-center gap-1.5 min-h-[48px]">
              {visorState === "speaking" && (
                <div className="flex items-center gap-1">
                  {[...Array(6)].map((_, i) => (
                    <motion.span
                      key={i}
                      animate={{
                        height: [6, 22, 6],
                      }}
                      transition={{
                        repeat: Infinity,
                        duration: 0.6 + i * 0.1,
                        ease: "easeInOut",
                      }}
                      className="w-1 bg-gradient-to-t from-fuchsia-500 to-purple-400 rounded-full"
                    />
                  ))}
                </div>
              )}
              {visorState === "thinking" && (
                <span className="text-[10px] font-mono tracking-widest text-cyan-400 uppercase animate-pulse flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-cyan-400 animate-ping" />
                  Analyzing query array...
                </span>
              )}
              {visorState === "speaking" && (
                <span className="text-[10px] font-mono tracking-widest text-fuchsia-400 uppercase">
                  Vocalizing Concierge Feedback
                </span>
              )}
              {visorState === "idle" && (
                <span className={`text-[10px] font-mono tracking-widest uppercase flex items-center gap-1.5 ${isLight ? "text-neutral-400" : "text-neutral-500"}`}>
                  <Terminal size={11} className="text-neutral-500" />
                  Interactive Mode • Aegis Ready
                </span>
              )}
            </div>

            {/* Mute and Voice Toggles */}
            <div className="mt-6 flex items-center gap-4">
              <button
                onClick={() => {
                  const muted = !isMuted;
                  setIsMuted(muted);
                  if (muted && "speechSynthesis" in window) {
                    window.speechSynthesis.cancel();
                  }
                }}
                className={`flex items-center gap-2 px-3 py-1.5 rounded-full border text-xs font-mono transition-all cursor-pointer ${
                  !isMuted
                    ? "bg-fuchsia-600/10 border-fuchsia-500 text-fuchsia-500 hover:bg-fuchsia-600/20"
                    : isLight
                    ? "bg-neutral-100 border-neutral-250 text-neutral-500 hover:bg-neutral-200"
                    : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-700"
                }`}
              >
                {!isMuted ? <Volume2 size={13} /> : <VolumeX size={13} />}
                <span>{!isMuted ? "Voice Synthesis: On" : "Voice Synthesis: Off"}</span>
              </button>
            </div>
          </div>

          {/* RIGHT COLUMN: Conversation Stream & Keyboard Hub */}
          <div className="flex-1 flex flex-col justify-between h-[60vh] lg:h-full relative overflow-hidden">
            {/* Header info bar */}
            <div className={`px-6 py-4 border-b flex items-center justify-between ${
              isLight ? "border-neutral-150" : "border-neutral-900"
            }`}>
              <div className="flex items-center space-x-2">
                <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                <span className="text-xs font-semibold font-mono tracking-widest uppercase text-neutral-400">
                  Gemini Cybernet Terminal
                </span>
              </div>

              {/* API Key management icon */}
              {!isEnvKeyConfigured && (
                <button
                  onClick={() => setShowKeyInput(!showKeyInput)}
                  className={`p-1.5 rounded-lg border cursor-pointer transition-all ${
                    apiKey
                      ? "border-green-500/30 text-green-400 hover:bg-green-500/10"
                      : "border-neutral-800 text-neutral-400 hover:bg-neutral-900"
                  }`}
                  title="Configure Gemini API Key"
                >
                  <Key size={13} />
                </button>
              )}
            </div>

            {/* API Key input panel overlay */}
            <AnimatePresence>
              {showKeyInput && !isEnvKeyConfigured && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className={`px-6 py-4 border-b flex flex-col gap-2.5 overflow-hidden z-20 absolute top-[49px] left-0 right-0 ${
                    isLight ? "bg-neutral-50 border-neutral-200" : "bg-neutral-950 border-neutral-900"
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-mono uppercase text-neutral-400 block font-semibold">
                      Configure Gemini API Key (Direct API beta)
                    </span>
                    <a
                      href="https://aistudio.google.com/"
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] text-fuchsia-400 hover:underline flex items-center gap-0.5"
                    >
                      Get free key <ExternalLink size={10} />
                    </a>
                  </div>

                  <div className="flex items-center gap-2">
                    <input
                      type="password"
                      placeholder="Paste your Gemini API key (AI Studio)"
                      defaultValue={apiKey}
                      id="gemini-key-input"
                      className={`flex-1 text-xs rounded-xl px-3 py-2 focus:outline-none border transition-colors ${
                        isLight
                          ? "bg-white text-neutral-900 border-neutral-300 focus:border-fuchsia-500"
                          : "bg-neutral-900 text-white border-neutral-800 focus:border-fuchsia-600"
                      }`}
                    />
                    <button
                      onClick={() => {
                        const inputEl = document.getElementById("gemini-key-input") as HTMLInputElement;
                        if (inputEl) saveApiKey(inputEl.value);
                      }}
                      className="px-4 py-2 bg-fuchsia-600 hover:bg-fuchsia-500 text-white rounded-xl text-xs font-semibold cursor-pointer flex items-center gap-1.5"
                    >
                      {apiKeySuccess ? <Check size={12} /> : <span>Save</span>}
                    </button>
                  </div>
                  <span className="text-[9px] text-neutral-500 leading-relaxed font-outfit">
                    *Note: Keys are stored exclusively in your local browser sandbox context (localStorage) and never uploaded.
                  </span>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Conversation Stream Scroll Scope */}
            <div
              ref={chatStreamRef}
              className={`flex-1 overflow-y-auto px-6 py-6 space-y-4 scroll-smooth ${
                isLight ? "scrollbar-thin scrollbar-thumb-neutral-200" : "scrollbar-thin scrollbar-thumb-neutral-800"
              }`}
            >
              {messages.map((msg, idx) => {
                const isBot = msg.sender === "bot";
                return (
                  <div key={idx} className={`flex items-start ${isBot ? "justify-start" : "justify-end"} space-x-3`}>
                    {isBot && (
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center mt-0.5 shrink-0 border ${
                        isLight
                          ? "bg-fuchsia-50 border-fuchsia-200 text-fuchsia-600"
                          : "bg-fuchsia-950/40 border-fuchsia-800/40 text-fuchsia-400"
                      }`}>
                        <Bot size={13} />
                      </div>
                    )}
                    <div className={`max-w-[82%] rounded-2xl p-3 px-4 text-xs leading-relaxed font-outfit border ${
                      isBot
                        ? isLight
                          ? "bg-neutral-50 text-neutral-800 border-neutral-200"
                          : "bg-neutral-900/40 text-neutral-200 border-neutral-850/80 shadow-[0_4px_12px_rgba(0,0,0,0.15)]"
                        : isLight
                        ? "bg-fuchsia-600 text-white border-transparent shadow-[0_4px_10px_rgba(217,70,239,0.15)]"
                        : "bg-fuchsia-700 text-white border-transparent shadow-[0_4px_12px_rgba(168,85,247,0.1)]"
                    }`}>
                      {/* Markdown rendering fallback */}
                      <p className="whitespace-pre-wrap leading-relaxed select-text">{msg.text}</p>
                      <span className={`text-[8px] block text-right mt-1 font-mono ${
                        isBot ? "text-neutral-500" : "text-fuchsia-200"
                      }`}>
                        {msg.timestamp}
                      </span>
                    </div>
                    {!isBot && (
                      <div className={`w-7 h-7 rounded-full flex items-center justify-center mt-0.5 shrink-0 border ${
                        isLight
                          ? "bg-neutral-100 border-neutral-200 text-neutral-600"
                          : "bg-neutral-900 border-neutral-800 text-neutral-400"
                      }`}>
                        <User size={13} />
                      </div>
                    )}
                  </div>
                );
              })}

              {/* Loader node while thinking */}
              {visorState === "thinking" && (
                <div className="flex items-start space-x-3">
                  <div className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border ${
                    isLight
                      ? "bg-fuchsia-50 border-fuchsia-200 text-fuchsia-600"
                      : "bg-fuchsia-950/40 border-fuchsia-800/40 text-fuchsia-400"
                  }`}>
                    <Bot size={13} />
                  </div>
                  <div className={`rounded-2xl p-3 px-4 text-xs leading-relaxed flex items-center space-x-1.5 border ${
                    isLight
                      ? "bg-neutral-50 text-neutral-500 border-neutral-200"
                      : "bg-neutral-900/40 text-neutral-400 border-neutral-850/80"
                  }`}>
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                    <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce" />
                  </div>
                </div>
              )}
            </div>

            {/* Prompt controls and Input Area */}
            <div className={`p-6 border-t ${isLight ? "border-neutral-150" : "border-neutral-900"}`}>
              
              {/* Quick recommended options */}
              <div className="mb-4">
                <span className="text-[9px] font-mono uppercase tracking-widest text-neutral-500 block mb-2 font-semibold">
                  Select Suggested Inquiry
                </span>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {suggestedQuestions.map((q, qidx) => (
                    <button
                      key={qidx}
                      onClick={() => handleSendMessage(q)}
                      disabled={visorState === "thinking"}
                      className={`text-[10px] font-outfit text-left border px-3 py-2 rounded-xl transition-all cursor-pointer truncate ${
                        visorState === "thinking"
                          ? "opacity-55 cursor-not-allowed"
                          : isLight
                          ? "text-neutral-700 bg-neutral-50 hover:bg-fuchsia-50/50 border-neutral-200 hover:border-fuchsia-200"
                          : "text-neutral-300 bg-neutral-900/40 hover:bg-fuchsia-950/15 border border-neutral-850/60 hover:border-fuchsia-900/30"
                      }`}
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>

              {/* Chat Input form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage(inputText);
                }}
                className="relative flex items-center"
              >
                <input
                  type="text"
                  placeholder={
                    visorState === "thinking"
                      ? "Aegis is processing query..."
                      : "Ask Aegis about skills, projects, timeline..."
                  }
                  value={inputText}
                  onChange={(e) => setInputText(e.target.value)}
                  disabled={visorState === "thinking"}
                  className={`w-full text-xs rounded-2xl pl-4 pr-12 py-3.5 focus:outline-none border transition-all ${
                    visorState === "thinking"
                      ? "opacity-55 cursor-not-allowed"
                      : isLight
                      ? "bg-neutral-50 text-neutral-900 placeholder-neutral-400 border-neutral-200 focus:border-fuchsia-500 shadow-sm"
                      : "bg-neutral-900/60 text-white placeholder-neutral-500 border-neutral-800 focus:border-fuchsia-800"
                  }`}
                />
                <button
                  type="submit"
                  disabled={!inputText.trim() || visorState === "thinking"}
                  className={`absolute right-2.5 top-1/2 -translate-y-1/2 w-9 h-9 rounded-xl flex items-center justify-center text-white transition-all cursor-pointer ${
                    !inputText.trim() || visorState === "thinking"
                      ? "bg-neutral-800/50 text-neutral-500 cursor-not-allowed"
                      : "bg-fuchsia-600 hover:bg-fuchsia-500 shadow-md hover:shadow-fuchsia-500/20 active:scale-95"
                  }`}
                >
                  <Send size={13} />
                </button>
              </form>

              {/* Footer info badge */}
              <div className={`flex items-center justify-center space-x-2 mt-4 text-[9px] font-mono tracking-wider ${
                isLight ? "text-neutral-400" : "text-neutral-600"
              }`}>
                <Sparkles size={8} />
                <span>Aegis Cybernetics • In partnership with Gemini 2.5 Flash</span>
              </div>

            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
