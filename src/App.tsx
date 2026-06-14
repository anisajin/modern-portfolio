import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShieldCheck, Github, Linkedin } from "lucide-react";
import Header from "./components/Header";
import LeftColumn from "./components/LeftColumn";
import RightColumn from "./components/RightColumn";
import InfoModal from "./components/InfoModal";
import ChatConsole from "./components/ChatConsole";
import ParticleBackground from "./components/ParticleBackground";

export default function App() {
  const [activeTab, setActiveTab] = useState("Home");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [showSuccessToast, setShowSuccessToast] = useState(false);
  const [successEmail, setSuccessEmail] = useState("");
  const [leadsCount, setLeadsCount] = useState(() => {
    try {
      const existing = localStorage.getItem("portfolio_leads") || "[]";
      return JSON.parse(existing).length;
    } catch {
      return 0;
    }
  });

  const [theme, setTheme] = useState<"dark" | "light">(() => {
    try {
      return (localStorage.getItem("portfolio_theme") as "dark" | "light") || "dark";
    } catch {
      return "dark";
    }
  });

  const handleThemeToggle = () => {
    const nextTheme = theme === "dark" ? "light" : "dark";
    setTheme(nextTheme);
    try {
      localStorage.setItem("portfolio_theme", nextTheme);
    } catch {
      // Ignore block
    }
  };

  // Scroll/focus trigger on clicking "Let's Connect"
  const handleConnectClick = () => {
    const inputEl = document.querySelector('input[type="email"]') as HTMLInputElement;
    if (inputEl) {
      inputEl.focus();
      // Scroll to input container on mobile/tablet view
      inputEl.scrollIntoView({ behavior: "smooth", block: "center" });

      // Highlight the card temporary with a pulse
      const cardEl = inputEl.closest(".glow-card");
      if (cardEl) {
        cardEl.classList.add("ring-2", "ring-fuchsia-500", "scale-102");
        setTimeout(() => {
          cardEl.classList.remove("ring-2", "ring-fuchsia-500", "scale-102");
        }, 1200);
      }
    } else {
      // Fallback
      setActiveTab("Contact");
    }
  };

  const handleLeadSuccess = (email: string) => {
    setSuccessEmail(email);
    setShowSuccessToast(true);
    try {
      const existing = localStorage.getItem("portfolio_leads") || "[]";
      setLeadsCount(JSON.parse(existing).length);
    } catch {
      // Ignore
    }
    setTimeout(() => {
      setShowSuccessToast(false);
    }, 5000);
  };

  const handleModalClose = () => {
    setActiveTab("Home");
  };

  const isLight = theme === "light";

  return (
    <div className={`relative min-h-screen flex flex-col justify-between overflow-x-hidden font-sans transition-colors duration-500 ${
      isLight ? "bg-[#fafafc] text-neutral-800" : "bg-[#030303] text-white"
    }`}>
      
      {/* Subtle, interactive particle animation background (color-adapting) */}
      <ParticleBackground theme={theme} />
      
      {/* Absolute Header Navigation */}
      <Header
        activeTab={activeTab === "Home" ? "Home" : activeTab}
        setActiveTab={(tab) => {
          if (tab === "Home") {
            setActiveTab("Home");
          } else {
            setActiveTab(tab);
          }
        }}
        onConnectClick={handleConnectClick}
        onChatClick={() => setIsChatOpen(!isChatOpen)}
        theme={theme}
        onThemeToggle={handleThemeToggle}
      />

      {/* Main Container Area */}
      <main className="flex-grow flex items-center justify-center relative w-full pt-28 pb-20 px-6 sm:px-12 md:px-24 max-w-7xl mx-auto z-10">
        
        {/* Giant Monogram Behind Content: ANI SAJIN */}
        <div className="absolute inset-x-0 top-[18vh] md:top-[12vh] flex items-center justify-center select-none pointer-events-none z-0 overflow-hidden px-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className={`text-[14vw] font-outfit font-black tracking-tighter select-none block uppercase text-center leading-none transition-colors duration-500 ${
              isLight ? "text-neutral-200/40" : "text-neutral-800/40"
            }`}
            style={{ 
              textShadow: isLight
                ? "0 0 25px rgba(168, 85, 247, 0.04)"
                : "0 0 40px rgba(168, 85, 247, 0.15), 0 0 80px rgba(139, 92, 246, 0.1)",
              letterSpacing: "-0.04em"
            }}
          >
            ANI SAJIN
          </motion.div>
        </div>

        {/* Two Column Layout Grid */}
        <div className="w-full flex flex-col lg:flex-row lg:items-center justify-between gap-12 lg:gap-8 relative z-10 mt-6 lg:mt-0">
          
          {/* Left Block Elements */}
          <LeftColumn
            onViewProjects={() => setActiveTab("Projects")}
            onBadgeClick={() => setActiveTab("Projects")}
            theme={theme}
          />

          {/* Right Block Elements */}
          <RightColumn 
            onSuccess={handleLeadSuccess} 
            theme={theme}
          />
        </div>
      </main>

      {/* Footer & Lead Hub indicator */}
      <footer className={`w-full max-w-7xl mx-auto px-6 sm:px-12 md:px-24 pb-8 z-10 flex flex-col sm:flex-row items-center justify-between gap-4 font-outfit text-[11px] md:text-xs transition-colors duration-500 ${
        isLight ? "text-neutral-500" : "text-neutral-500"
      }`}>
        {/* Brand alignment details & Live Lead Database shortcut */}
        <div className="flex items-center">
          <button 
            onClick={() => setActiveTab("Leads")}
            className={`font-medium transition-colors cursor-pointer flex items-center space-x-1.5 ${
              isLight ? "hover:text-fuchsia-600 text-neutral-500" : "hover:text-fuchsia-400 text-neutral-500"
            }`}
          >
            <span>Lead Hub:</span>
            <span className={`border font-mono text-[10px] px-2 py-0.5 rounded-full inline-block transition-colors duration-500 ${
              isLight ? "bg-white border-neutral-200 text-neutral-700" : "bg-neutral-900 border-neutral-800 text-neutral-300"
            }`}>
              {leadsCount} submitted
            </span>
          </button>
        </div>

        {/* Footer social links */}
        <div className="flex items-center space-x-4">
          <a
            href="https://github.com"
            target="_blank"
            rel="noreferrer"
            className={`flex items-center space-x-1 transition-colors py-1 ${
              isLight ? "text-neutral-500 hover:text-neutral-950" : "text-neutral-500 hover:text-white"
            }`}
          >
            <Github size={13} />
            <span>GitHub</span>
          </a>
          <span className={isLight ? "text-neutral-200" : "text-neutral-700"}>•</span>
          <a
            href="https://linkedin.com"
            target="_blank"
            rel="noreferrer"
            className={`flex items-center space-x-1 transition-colors py-1 ${
              isLight ? "text-neutral-500 hover:text-neutral-950" : "text-neutral-500 hover:text-white"
            }`}
          >
            <Linkedin size={13} />
            <span>LinkedIn</span>
          </a>
        </div>
      </footer>

      {/* Interactive Overlay Modal Popups for Nav Sections */}
      <AnimatePresence>
        {activeTab !== "Home" && (
          <InfoModal
            tabName={activeTab}
            isOpen={activeTab !== "Home"}
            onClose={handleModalClose}
            leadsCount={leadsCount}
            theme={theme}
          />
        )}
      </AnimatePresence>

      {/* Interactive Chat Dialog Drawer panel */}
      <AnimatePresence>
        {isChatOpen && (
          <ChatConsole
            isOpen={isChatOpen}
            onClose={() => setIsChatOpen(false)}
            theme={theme}
          />
        )}
      </AnimatePresence>

      {/* Floating Success Toast notification */}
      <AnimatePresence>
        {showSuccessToast && (
          <motion.div
            initial={{ opacity: 0, y: 50, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: 20, x: "-50%" }}
            className="fixed bottom-10 left-1/2 -translate-x-1/2 bg-neutral-950 border border-fuchsia-500/40 text-neutral-100 text-xs font-outfit px-5 py-3.5 rounded-2xl shadow-[0_10px_35px_rgba(168,85,247,0.3)] z-50 flex items-center space-x-2.5 max-w-sm"
          >
            <ShieldCheck size={16} className="text-green-400 shrink-0" />
            <div>
              <p className="font-semibold text-white">Lead capture success!</p>
              <p className="text-neutral-400 text-[10px] truncate mt-0.5">Email registered: {successEmail}</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
