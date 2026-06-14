import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, ArrowRight, Menu, X, Sun, Moon } from "lucide-react";

interface HeaderProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onConnectClick: () => void;
  onChatClick: () => void;
  theme: "light" | "dark";
  onThemeToggle: () => void;
}

export default function Header({ activeTab, setActiveTab, onConnectClick, onChatClick, theme, onThemeToggle }: HeaderProps) {
  const [istTime, setIstTime] = useState("");
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const updateTime = () => {
      try {
        const formatter = new Intl.DateTimeFormat("en-US", {
          timeZone: "Asia/Kolkata",
          hour: "numeric",
          minute: "2-digit",
          hour12: true,
        });
        const formatted = formatter.format(new Date());
        // Clean up format to match: "11:24am" (no space, lowercase)
        const cleanedTime = formatted.replace(/\s+/g, "").toLowerCase();
        setIstTime(cleanedTime);
      } catch (e) {
        setIstTime("11:24am"); // Fallback
      }
    };

    updateTime();
    const interval = setInterval(updateTime, 30); // Instant update, then standard updates
    const periodicInterval = setInterval(updateTime, 30000); // Update every 30s
    return () => {
      clearInterval(interval);
      clearInterval(periodicInterval);
    };
  }, []);

  const navItems = ["Home", "Projects", "Experience", "Skills", "Contact"];
  const isLight = theme === "light";

  return (
    <header className={`fixed top-0 left-0 w-full z-50 backdrop-blur-md px-6 md:px-12 py-5 border-b transition-colors duration-500 ${
      isLight ? "bg-[#ffffff]/60 border-neutral-200/50" : "bg-[#000000]/60 border-neutral-900/40"
    }`}>
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Left Side: Logo & Live Time Info */}
        <div className="flex items-center space-x-4">
          <div className="flex items-center cursor-pointer select-none group" onClick={() => setActiveTab("Home")}>
            {/* Elegant glowing signature AS monogram */}
            <div className={`relative flex items-center justify-center w-10 h-10 rounded-full border transition-all duration-300 ${
              isLight 
                ? "bg-white border-fuchsia-300 shadow-[0_4px_12px_rgba(217,70,239,0.12)] group-hover:border-fuchsia-500 group-hover:shadow-[0_4px_16px_rgba(168,85,247,0.25)]" 
                : "bg-neutral-950 border-fuchsia-500/40 shadow-[0_0_15px_rgba(217,70,239,0.2)] group-hover:border-fuchsia-500 group-hover:shadow-[0_0_20px_rgba(217,70,239,0.45)]"
            }`}>
              <span className="font-outfit text-sm font-black tracking-tight text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-400 to-purple-300 italic">
                AS
              </span>
              <div className="absolute inset-0 rounded-full bg-fuchsia-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            <span className={`ml-3 font-outfit text-xs md:text-sm tracking-tight font-medium hidden sm:inline-flex items-center gap-2 transition-colors duration-500 ${
              isLight ? "text-neutral-600" : "text-neutral-400"
            }`}>
              <span className={`inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full border transition-colors duration-500 ${
                isLight ? "bg-emerald-100/65 border-emerald-200 text-emerald-700" : "bg-emerald-950/40 border-emerald-800/30 text-emerald-400"
              }`}>
                <span className="relative flex h-1.5 w-1.5">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isLight ? "bg-emerald-500" : "bg-emerald-400"}`}></span>
                  <span className={`relative inline-flex rounded-full h-1.5 w-1.5 ${isLight ? "bg-emerald-600" : "bg-emerald-500"}`}></span>
                </span>
                <span className={`font-black text-[9px] uppercase tracking-wider ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>Available</span>
              </span>
              <span className="text-neutral-700">|</span>
               Tamil Nadu, India <span className="mx-1.5 text-neutral-600">•</span> {istTime || "11:24pm"}
            </span>
          </div>
        </div>

        {/* Center: Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center space-x-8">
          {navItems.map((item) => {
            const isActive = activeTab === item;
            return (
              <button
                key={item}
                onClick={() => setActiveTab(item)}
                className={`relative font-outfit text-xs uppercase tracking-wider font-medium cursor-pointer transition-colors duration-200 py-1.5 ${
                  isActive 
                    ? (isLight ? "text-neutral-950 font-semibold" : "text-white") 
                    : (isLight ? "text-neutral-500 hover:text-neutral-900" : "text-neutral-400 hover:text-neutral-200")
                }`}
              >
                {item}
                {isActive && (
                  <motion.div
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-1/2 -translate-x-1/2 w-4 h-[3px] bg-fuchsia-500 rounded-full"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* Right Side: Chat Actions & Mobile/Tablet Menu Toggle */}
        <div className="flex items-center space-x-2.5">
          {/* Elegant Theme Toggle Button */}
          <button
            onClick={onThemeToggle}
            className={`w-10 h-10 flex items-center justify-center rounded-full border transition-all cursor-pointer group ${
              isLight 
                ? "border-neutral-200 bg-white hover:bg-neutral-100 text-amber-500 shadow-sm hover:shadow-[0_4px_12px_rgba(245,158,11,0.15)]" 
                : "border-neutral-800 bg-neutral-950/40 hover:bg-neutral-900/60 text-fuchsia-400 hover:text-fuchsia-300"
            }`}
            title={`Switch to ${isLight ? "dark" : "light"} mode`}
          >
            {isLight ? (
              <Sun size={15} className="group-hover:rotate-45 transition-transform duration-300" />
            ) : (
              <Moon size={15} className="group-hover:-rotate-12 transition-transform duration-300" />
            )}
          </button>

          {/* Chat Icon Button */}
          <button
            onClick={onChatClick}
            className={`w-10 h-10 flex items-center justify-center rounded-full border transition-all cursor-pointer group ${
              isLight 
                ? "border-neutral-200 bg-white hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900 shadow-sm"
                : "border-neutral-800 hover:border-neutral-700 bg-neutral-950/40 hover:bg-neutral-900/60 text-neutral-300 hover:text-white"
            }`}
            title="Chat/Feedback Desk"
          >
            <MessageSquare size={16} className="group-hover:scale-110 transition-transform duration-200" />
          </button>

          {/* Let's Connect Pill Button */}
          <button
            onClick={onConnectClick}
            className={`hidden sm:flex items-center space-x-2 px-4 py-2 rounded-full border transition-all cursor-pointer group ${
              isLight
                ? "border-fuchsia-200 bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white shadow-sm hover:shadow-[0_4px_15px_rgba(217,70,239,0.25)]"
                : "border-fuchsia-950/50 hover:border-fuchsia-700/65 bg-neutral-950/60 hover:bg-fuchsia-950/20 text-neutral-200 hover:text-white shadow-[0_0_12px_rgba(168,85,247,0.05)] hover:shadow-[0_0_16px_rgba(217,70,239,0.2)]"
            }`}
          >
            <span>Let's Connect</span>
            <div className={`w-5 h-5 rounded-full flex items-center justify-center transition-all ${
              isLight
                ? "bg-white/25 border-white/20 text-white"
                : "bg-neutral-900 border-neutral-800 group-hover:bg-fuchsia-500 group-hover:border-fuchsia-400 group-hover:text-white text-neutral-400"
            }`}>
              <ArrowRight size={10} className="group-hover:translate-x-0.5 transition-transform duration-200" />
            </div>
          </button>

          {/* Mobile/Tablet Menu Button */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`lg:hidden w-10 h-10 flex items-center justify-center rounded-full border transition-all cursor-pointer ${
              isLight
                ? "border-neutral-200 bg-white hover:bg-neutral-100 text-neutral-600 hover:text-neutral-900 shadow-sm"
                : "border-neutral-800 hover:border-neutral-700 bg-neutral-950/60 text-neutral-300 hover:text-white"
            }`}
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </div>

      {/* Mobile/Tablet Menu Backdrop & Drawer Panel */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.35, ease: "easeInOut" }}
            className={`lg:hidden absolute top-full left-0 w-full backdrop-blur-lg border-b overflow-hidden z-40 px-6 py-7 flex flex-col space-y-6 transition-colors duration-500 ${
              isLight ? "bg-white/95 border-neutral-200" : "bg-[#030303]/95 border-neutral-900/80"
            }`}
          >
            {/* Nav items list */}
            <div className="flex flex-col space-y-2">
              {navItems.map((item) => {
                const isActive = activeTab === item;
                return (
                  <button
                    key={item}
                    onClick={() => {
                      setActiveTab(item);
                      setIsMobileMenuOpen(false);
                    }}
                    className={`text-left font-outfit text-xs uppercase tracking-wider font-semibold py-2.5 border-b flex justify-between items-center ${
                      isLight ? "border-neutral-100" : "border-neutral-900/35"
                    } ${
                      isActive
                        ? (isLight ? "text-fuchsia-600 font-semibold" : "text-fuchsia-400")
                        : (isLight ? "text-neutral-500 hover:text-neutral-900" : "text-neutral-400 hover:text-neutral-200")
                    }`}
                  >
                    <span>{item}</span>
                    {isActive && (
                      <span className="w-1.5 h-1.5 rounded-full bg-fuchsia-500" />
                    )}
                  </button>
                );
              })}
            </div>

            {/* Mobile Actions: Let's Connect (if hidden from header on sm mode) */}
            <div className="flex flex-col sm:hidden pt-1">
              <button
                onClick={() => {
                  onConnectClick();
                  setIsMobileMenuOpen(false);
                }}
                className={`w-full flex items-center justify-between px-5 py-3 rounded-full border transition-all duration-300 ${
                  isLight ? "border-fuchsia-400 bg-gradient-to-r from-fuchsia-600 to-purple-600 text-white" : "border-fuchsia-800/40 bg-fuchsia-950/20 text-neutral-200 hover:text-white"
                }`}
              >
                <span>Let's Connect</span>
                <ArrowRight size={12} className={`animate-pulse ${isLight ? "text-white" : "text-fuchsia-400"}`} />
              </button>
            </div>

            {/* Location & availability status */}
            <div className={`text-[10px] font-mono tracking-wider pt-2 flex items-center gap-1.5 flex-wrap transition-colors duration-500 ${
              isLight ? "text-neutral-500" : "text-neutral-500"
            }`}>
              <span className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded border transition-colors duration-500 ${
                isLight ? "bg-emerald-100/65 border-emerald-200 text-emerald-700" : "bg-emerald-950/50 border-emerald-800/30 text-emerald-400"
              }`}>
                <span className="relative flex h-1 w-1">
                  <span className={`animate-ping absolute inline-flex h-full w-full rounded-full opacity-75 ${isLight ? "bg-emerald-500" : "bg-emerald-400"}`}></span>
                  <span className={`relative inline-flex rounded-full h-1 w-1 ${isLight ? "bg-emerald-600" : "bg-emerald-500"}`}></span>
                </span>
                <span className={`text-[8px] font-black uppercase ${isLight ? "text-emerald-700" : "text-emerald-400"}`}>Live Available</span>
              </span>
              <span className="text-neutral-700">|</span>
              <span>Tamil Nadu, India</span>
              <span className="text-neutral-700">•</span>
              <span>{istTime || "11:24pm"} IST</span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
