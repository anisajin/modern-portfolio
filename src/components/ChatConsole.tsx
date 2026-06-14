import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, User, Bot, Sparkles, Command } from "lucide-react";

interface ChatConsoleProps {
  isOpen: boolean;
  onClose: () => void;
  theme?: "light" | "dark";
}

interface Message {
  sender: "user" | "bot";
  text: string;
  time: string;
}

export default function ChatConsole({ isOpen, onClose, theme = "dark" }: ChatConsoleProps) {
  const [messages, setMessages] = useState<Message[]>([
    {
      sender: "bot",
      text: "Hi there! I'm the automated portfolio assistant for Ani Sajin. Feel free to click one of the quick questions below or type a message!",
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputText, setInputText] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  const isLight = theme === "light";

  const quickPrompts = [
    "What is your current availability?",
    "Tell me about the 50+ email templates",
    "Where are you based?",
    "Can we schedule a quick call?",
  ];

  const getAutoResponse = (query: string): string => {
    const q = query.toLowerCase();
    if (q.includes("availability") || q.includes("available") || q.includes("hire") || q.includes("work")) {
      return "Ani Sajin is currently open to select contract engagements, freelance frontend architecture projects, and full-time remote opportunities! Drop your details in the contact lead box on the main page!";
    }
    if (q.includes("template") || q.includes("email") || q.includes("50+")) {
      return "Ani has built over 50+ bespoke production-ready email templates. They are coded using HTML-optimized tables and MJML, scoring perfect render compatibility across tricky clients like Outlook, Microsoft 365, iOS Mail, and Android Hubs.";
    }
    if (q.includes("base") || q.includes("location") || q.includes("where") || q.includes("new york")) {
      return "Ani is based in New York, USA. Operating under the Eastern Time Zone (EST/EDT) and available for collaboration globally.";
    }
    if (q.includes("call") || q.includes("schedule") || q.includes("meet") || q.includes("connect")) {
      return "Absolutely! Please leave your email address on the 'Let's Build Together' portal on the right, and I will match up and shoot you an invite link right away.";
    }
    return "Thank you for writing! Ani generally responds within 1-2 hours. Please absolute-lock your contact invitation by putting your email in the 'Let's Build Together' lead module!";
  };

  const handleSend = (text: string) => {
    if (!text.trim()) return;

    const currentTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: Message = { sender: "user", text, time: currentTime };

    setMessages((prev) => [...prev, userMsg]);
    setInputText("");
    setIsTyping(true);

    // Simulate natural typing rhythm
    setTimeout(() => {
      const replyText = getAutoResponse(text);
      const botMsg: Message = { sender: "bot", text: replyText, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
      setMessages((prev) => [...prev, botMsg]);
      setIsTyping(false);
    }, 1000);
  };

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-y-0 right-0 w-full sm:max-w-md z-50 flex">
      {/* Click outside backdrop mask */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 bg-[#000000]/70 backdrop-blur-sm cursor-pointer"
      />

      {/* Main console drawer */}
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", damping: 25, stiffness: 200 }}
        className={`relative h-full w-full border-l p-6 flex flex-col justify-between z-10 transition-colors duration-500 ${
          isLight
            ? "bg-white border-fuchsia-100 shadow-[0_0_40px_rgba(168,85,247,0.06)]"
            : "bg-neutral-950 border-l border-fuchsia-950/40 shadow-[0_0_40px_rgba(0,0,0,0.9)]"
        }`}
      >
        {/* Top bar */}
        <div>
          <div className={`flex items-center justify-between border-b pb-4 mb-4 transition-colors duration-500 ${
            isLight ? "border-neutral-100" : "border-neutral-900"
          }`}>
            <div className="flex items-center space-x-2.5">
              <div className="w-2.5 h-2.5 rounded-full bg-fuchsia-500 animate-pulse" />
              <h3 className={`text-sm font-semibold font-outfit uppercase tracking-wider flex items-center gap-1.5 transition-colors duration-500 ${
                isLight ? "text-neutral-900" : "text-white"
              }`}>
                <Command size={14} className="text-fuchsia-500" /> Interaction Desk
              </h3>
            </div>
            <button
              onClick={onClose}
              className={`w-7 h-7 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                isLight
                  ? "bg-neutral-50 border-neutral-200 text-neutral-500 hover:text-neutral-900 hover:border-neutral-300"
                  : "bg-neutral-900 border-neutral-850 hover:border-neutral-700 text-neutral-400 hover:text-white"
              }`}
            >
              <X size={12} />
            </button>
          </div>

          {/* Quick options panel */}
          <div className="mb-4">
            <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500 block mb-2">Suggested Inquiries</span>
            <div className="flex flex-wrap gap-2">
              {quickPrompts.map((pt, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(pt)}
                  className={`text-[11px] font-outfit text-left border px-3 py-1.5 rounded-xl transition-all w-full cursor-pointer ${
                    isLight
                      ? "text-neutral-700 bg-neutral-50 hover:bg-fuchsia-50/50 border-neutral-200 hover:border-fuchsia-200"
                      : "text-neutral-300 bg-neutral-900/60 hover:bg-fuchsia-950/15 border border-neutral-850 hover:border-fuchsia-800/20"
                  }`}
                >
                  {pt}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Conversation stream scroll scope */}
        <div className="flex-1 overflow-y-auto mb-4 pr-1 space-y-4 max-h-[50vh] scrollbar-none">
          {messages.map((msg, iIdx) => {
            const isBot = msg.sender === "bot";
            return (
              <div key={iIdx} className={`flex items-start ${isBot ? "justify-start" : "justify-end"} space-x-2`}>
                {isBot && (
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center mt-1 shrink-0 border ${
                    isLight
                      ? "bg-fuchsia-50 border-fuchsia-200 text-fuchsia-500"
                      : "bg-fuchsia-950 border-fuchsia-800/40 text-fuchsia-400"
                  }`}>
                    <Bot size={12} />
                  </div>
                )}
                <div className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed font-outfit border ${
                  isBot
                    ? isLight
                      ? "bg-neutral-50 text-neutral-800 border-neutral-200"
                      : "bg-neutral-900 text-neutral-200 border-neutral-850"
                    : "bg-fuchsia-700 text-white rounded-br-none border-transparent"
                }`}>
                  <p>{msg.text}</p>
                  <span className="text-[9px] text-neutral-500 block text-right mt-1 font-mono">{msg.time}</span>
                </div>
                {!isBot && (
                  <div className={`w-6 h-6 rounded-full flex items-center justify-center mt-1 shrink-0 border ${
                    isLight
                      ? "bg-neutral-100 border-neutral-200 text-neutral-600"
                      : "bg-neutral-900 border-neutral-800 text-neutral-400"
                  }`}>
                    <User size={12} />
                  </div>
                )}
              </div>
            );
          })}

          {isTyping && (
            <div className="flex items-start space-x-2">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 border ${
                isLight
                  ? "bg-fuchsia-50 border-fuchsia-200 text-fuchsia-500"
                  : "bg-fuchsia-950 border-fuchsia-800/40 text-fuchsia-400"
              }`}>
                <Bot size={12} />
              </div>
              <div className={`rounded-2xl p-3 px-4 text-xs leading-relaxed flex items-center space-x-1 border ${
                isLight
                  ? "bg-neutral-50 text-neutral-500 border-neutral-200"
                  : "bg-neutral-900 text-neutral-400 border-neutral-850"
              }`}>
                <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:-0.3s]" />
                <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce [animation-delay:-0.15s]" />
                <span className="w-1.5 h-1.5 bg-neutral-400 rounded-full animate-bounce" />
              </div>
            </div>
          )}

          <div ref={bottomRef} />
        </div>

        {/* Input cluster area */}
        <div className={`border-t pt-4 ${isLight ? "border-neutral-100" : "border-neutral-900"}`}>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              handleSend(inputText);
            }}
            className="relative flex items-center"
          >
            <input
              type="text"
              placeholder="Ask anything or drop some ideas..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className={`w-full text-xs rounded-2xl pl-4 pr-12 py-3 focus:outline-none border transition-colors ${
                isLight
                  ? "bg-neutral-50 text-neutral-900 placeholder-neutral-400 border-neutral-200 focus:border-fuchsia-400"
                  : "bg-neutral-900 text-white placeholder-neutral-500 border-neutral-800 focus:border-fuchsia-800"
              }`}
            />
            <button
              type="submit"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-xl bg-fuchsia-600 hover:bg-fuchsia-500 flex items-center justify-center text-white transition-colors cursor-pointer"
            >
              <Send size={12} />
            </button>
          </form>
          <div className={`flex items-center justify-center space-x-2 mt-3 text-[10px] ${
            isLight ? "text-neutral-400" : "text-neutral-600"
          }`}>
            <Sparkles size={8} />
            <span>Interactive Portfolio Desk • Offline Sandbox Mode</span>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
