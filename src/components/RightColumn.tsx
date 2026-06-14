import { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { Mail, ArrowRight, CheckCircle2, AlertCircle } from "lucide-react";

interface RightColumnProps {
  onSuccess: (email: string) => void;
  theme: "light" | "dark";
}

export default function RightColumn({ onSuccess, theme }: RightColumnProps) {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!email) {
      setErrorMessage("Please enter an email address.");
      setStatus("error");
      return;
    }

    // Basic regex validation
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      setErrorMessage("Please enter a valid email address.");
      setStatus("error");
      return;
    }

    setStatus("submitting");

    // Simulate save / API call
    setTimeout(() => {
      try {
        // Save to localStorage so leads persist across page reloads!
        const existingLeadsStr = localStorage.getItem("portfolio_leads") || "[]";
        const leads = JSON.parse(existingLeadsStr);
        leads.push({
          email,
          timestamp: new Date().toISOString(),
        });
        localStorage.setItem("portfolio_leads", JSON.stringify(leads));

        setStatus("success");
        onSuccess(email);
        setEmail("");

        // Reset to idle after 4 seconds
        setTimeout(() => {
          setStatus("idle");
        }, 4000);
      } catch (err) {
        setErrorMessage("Something went wrong. Please try again.");
        setStatus("error");
      }
    }, 1200);
  };

  const isLight = theme === "light";

  return (
    <motion.div
      initial={{ opacity: 0, x: 30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
      className="flex flex-col space-y-8 z-10 w-full lg:max-w-[44%] justify-center"
    >
      {/* Top Headline Text */}
      <div className="text-left">
        <p className="text-lg md:text-2xl font-outfit font-light leading-relaxed">
          <span className={`text-fuchsia-500 font-semibold inline-block mr-2 transition-all duration-500 ${
            isLight ? "drop-shadow-[0_2px_4px_rgba(217,70,239,0.15)]" : "drop-shadow-[0_0_8px_rgba(217,70,239,0.3)]"
          }`}>
            Frontend Developer
          </span>
          <span className={`transition-colors duration-500 ${isLight ? "text-neutral-700" : "text-neutral-200"}`}>
            focused on responsive websites, email templates, and interactive web experiences.
          </span>
        </p>
      </div>

      {/* "Let's Build Together" Interactive Form Card */}
      <div className="relative group">
        {/* Colorful Glow Background Backdrop */}
        <div className={`absolute -inset-0.5 bg-gradient-to-r from-fuchsia-600 to-indigo-600 rounded-3xl blur-xl transition-all duration-500 ${
          isLight ? "opacity-5 group-hover:opacity-10" : "opacity-15 group-hover:opacity-25"
        }`} />

        <div className={`relative backdrop-blur-xl rounded-3xl p-6 md:p-8 transition-colors duration-500 glow-card ${
          isLight
            ? "bg-white/80 border border-fuchsia-100 shadow-[0_10px_30px_rgba(168,85,247,0.06)]"
            : "bg-neutral-950/70 border border-fuchsia-900/30 shadow-[0_10px_30px_rgba(0,0,0,0.8)]"
        }`}>
          <h2 className={`text-2xl md:text-3xl font-outfit font-semibold tracking-tight mb-3 transition-colors duration-500 ${
            isLight ? "text-neutral-900" : "text-white"
          }`}>
            Let's Build{" "}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-fuchsia-500 to-purple-400 drop-shadow-[0_0_15px_rgba(217,70,239,0.35)]">
              Together
            </span>
          </h2>

          <p className={`text-xs md:text-sm font-outfit leading-relaxed max-w-sm mb-6 transition-colors duration-500 ${
            isLight ? "text-neutral-500" : "text-neutral-400"
          }`}>
            Have a project in mind? Let's create responsive, modern, and performance-focused web experiences.
          </p>

          {/* Form */}
          <form onSubmit={handleSubmit} className="relative z-10">
            <div className={`relative flex items-center rounded-full px-4 py-2 transition-all duration-300 ${
              isLight
                ? "bg-neutral-50 border border-neutral-200 focus-within:border-fuchsia-500 shadow-[inset_0_1px_3px_rgba(0,0,0,0.03)] focus-within:shadow-[0_0_12px_rgba(217,70,239,0.15)]"
                : "bg-neutral-950 border border-neutral-800 focus-within:border-fuchsia-500/60 hover:border-neutral-700 shadow-[inset_0_2px_4px_rgba(0,0,0,0.6)]"
            }`}>
              {/* Mail Icon */}
              <div className="text-neutral-500 mr-2.5">
                <Mail size={16} />
              </div>

              {/* Input Field */}
              <input
                type="email"
                placeholder="your.email@example.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (status === "error") setStatus("idle");
                }}
                disabled={status === "submitting" || status === "success"}
                className={`w-full bg-transparent text-xs md:text-sm leading-tight focus:outline-none py-1 pr-12 auto-cols-min transition-colors duration-500 ${
                  isLight ? "text-neutral-900 placeholder-neutral-400" : "text-white placeholder-neutral-600"
                }`}
              />

              {/* Submit Button inside input pill */}
              <div className="absolute right-2 top-1/2 -translate-y-1/2">
                <motion.button
                  type="submit"
                  disabled={status === "submitting" || status === "success"}
                  whileHover={{ scale: status === "idle" ? 1.08 : 1 }}
                  whileTap={{ scale: status === "idle" ? 0.95 : 1 }}
                  className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-lg cursor-pointer ${
                    status === "success"
                      ? "bg-green-600 text-white"
                      : status === "submitting"
                      ? "bg-neutral-800 text-neutral-400 cursor-not-allowed"
                      : "bg-fuchsia-600 hover:bg-fuchsia-500 text-white"
                  }`}
                >
                  {status === "submitting" ? (
                    <div className="w-4 h-4 rounded-full border-2 border-neutral-400 border-t-white animate-spin" />
                  ) : (
                    <ArrowRight size={14} strokeWidth={2.5} />
                  )}
                </motion.button>
              </div>
            </div>

            {/* Form feedback */}
            <AnimatePresence mode="wait">
              {status === "error" && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center space-x-2 text-red-400/90 text-xs font-outfit mt-3 ml-2"
                >
                  <AlertCircle size={12} />
                  <span>{errorMessage}</span>
                </motion.div>
              )}

              {status === "success" && (
                <motion.div
                  initial={{ opacity: 0, y: -5 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center space-x-2 text-green-400 text-xs font-outfit mt-3 ml-2"
                >
                  <CheckCircle2 size={12} />
                  <span>Submission successful! Talk to you soon.</span>
                </motion.div>
              )}
            </AnimatePresence>
          </form>
        </div>
      </div>
    </motion.div>
  );
}
