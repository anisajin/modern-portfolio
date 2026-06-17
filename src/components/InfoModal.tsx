import { motion } from "motion/react";
import { X, ExternalLink, Code2, Briefcase, Award, Sparkles, CheckSquare, Layers, HelpCircle, Terminal } from "lucide-react";

interface InfoModalProps {
  tabName: string;
  isOpen: boolean;
  onClose: () => void;
  leadsCount?: number;
  theme?: "light" | "dark";
}

export default function InfoModal({ tabName, isOpen, onClose, leadsCount = 0, theme = "dark" }: InfoModalProps) {
  if (!isOpen) return null;

  const isLight = theme === "light";

  // Real portfolio data for Ani Sajin
  const projects = [
    {
      title: "Flighthub",
      role: "Frontend Developer",
      tech: ["HTML5", "CSS3", "JavaScript", "Figma"],
      desc: "Developed the complete frontend UI of a live airport lounge booking platform based on Figma designs. Crafted responsive multi-page interfaces, interactive scoring quiz structures, and resolved integration bugfixes.",
      url: "https://lounge.flighthub.com/"
    },
    {
      title: "World of Schools",
      role: "Frontend Developer",
      tech: ["HTML5", "CSS3", "JavaScript"],
      desc: "Developed and maintained multiple pages of a massive school directory platform in Dubai. Implemented responsive layout designs and optimized web assets to improve user flow alignments.",
      url: "https://ae.worldofschools.com/en/dubai/home"
    },
    {
      title: "UK Groceries",
      role: "UI Engineer",
      tech: ["React.js", "Tailwind CSS", "Framer Motion", "PHP"],
      desc: "Built a fully responsive modern grocery e-commerce platform. Engineered smooth UI animations, designed modular reusable components, and integrated backend-ready schema patterns.",
      url: "https://ukgroceries.vercel.app"
    },
    {
      title: "Ahlan Meet & Assist",
      role: "Frontend Specialist",
      tech: ["HTML", "CSS", "GSAP"],
      desc: "Created booking module UI for elite airport assistance services. Deployed smooth scroll timelines, GSAP motion patterns, with cross-browser and high-fidelity fidelity.",
      url: "https://ahlanmeetassist.com"
    },
    {
      title: "UBK Dubai",
      role: "Frontend Developer",
      tech: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      desc: "Developed a responsive corporate website using structured layouts. Ensured mobile responsiveness, robust cross-browser support, and clean accessibility compliance.",
      url: "https://ubkdubai.com"
    },
    {
      title: "Websmith2025",
      role: "Portfolio Builder",
      tech: ["React.js", "Tailwind CSS", "Vite"],
      desc: "Developed a personal web showcase portfolio showcasing performance, clean layout composition, modern styling rules, and state modularization.",
      url: "https://websmith2025.vercel.app"
    }
  ];

  const experience = [
    {
      company: "Timesworld Media and Technology Solutions Pvt. Ltd.",
      role: "HTML Developer (Full-time)",
      duration: "March 2023 - Present",
      points: [
        "Developed and maintained responsive web interfaces for international clients across India, Canada, and UAE.",
        "Built 30+ production-ready HTML email templates compatible across major modern clients including Outlook, Gmail, and Mobile Hubs.",
        "Converted Figma and Photoshop designs into pixel-perfect, responsive, semantic clean markup UI.",
        "Optimized client asset performance through clean code guidelines and image density compressions.",
        "Implemented interactive UI elements utilizing custom JavaScript, jQuery, and GSAP sequence hooks.",
        "Ensured cross-browser compatibility and robust mobile-first layout optimizations.",
        "Collaborated directly with UI decorators, designers, and foreign stakeholders on technical implementations."
      ],
    }
  ];

  const skills = [
    { category: "Frontend & Core", items: ["React.js", "JavaScript (ES6+)", "HTML5 / CSS3", "jQuery", "Git / GitHub"] },
    { category: "Styling & Layout", items: ["Tailwind CSS", "Bootstrap 5", "Responsive Web Design", "Figma-to-Code", "Web Accessibility"] },
    { category: "Animation & Effects", items: ["GSAP", "Framer Motion", "Micro-Interactions", "Transitions"] },
    { category: "Design Tools", items: ["Figma", "Adobe Photoshop", "Assets Processing"] }
  ];

  const educations = [
    { degree: "MBA (Master of Business Administration)", school: "Manonmaniam Sundaranar University", year: "2022" },
    { degree: "BA English Literature", school: "Manonmaniam Sundaranar University", year: "2020" }
  ];

  const certifications = [
    { title: "Certification in Web Development", provider: "G-TEC, Palayam" },
    { title: "Certification in MS Office", provider: "Thangam’s computer education center, Nagercoil" }
  ];

  const renderContent = () => {
    switch (tabName) {
      case "Projects":
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-2">
              <Code2 className="text-fuchsia-500" size={24} />
              <h3 className={`text-xl font-semibold font-outfit ${isLight ? "text-neutral-900" : "text-white"}`}>Featured Production Work</h3>
            </div>
            <p className={`${isLight ? "text-neutral-600" : "text-neutral-400"} text-sm font-outfit`}>
              A curated selection of responsive platforms, dynamic layouts, and pixel-precise designs.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
              {projects.map((proj, idx) => (
                <a
                  key={idx}
                  href={proj.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`border hover:border-fuchsia-500/40 rounded-2xl p-5 transition-all duration-300 group block hover:scale-[1.01] ${
                    isLight 
                      ? "bg-fuchsia-50/20 border-fuchsia-100/70 shadow-sm hover:bg-fuchsia-50/45" 
                      : "bg-neutral-900/60 border-neutral-800"
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <h4 className={`font-medium font-outfit group-hover:text-fuchsia-400 transition-colors flex items-center gap-1.5 ${
                      isLight ? "text-neutral-900" : "text-white"
                    }`}>
                      {proj.title}
                      <ExternalLink size={12} className="opacity-40 group-hover:opacity-100 group-hover:text-fuchsia-400 transition-opacity" />
                    </h4>
                    <span className={`text-[10px] uppercase tracking-wider px-2.5 py-1 rounded-full border ${
                      isLight 
                        ? "bg-fuchsia-100/50 text-fuchsia-700 border-fuchsia-200/50" 
                        : "bg-fuchsia-950/45 text-fuchsia-400 border-fuchsia-800/20"
                    }`}>{proj.role}</span>
                  </div>
                  <p className={`text-xs font-outfit leading-relaxed mb-4 ${isLight ? "text-neutral-600" : "text-neutral-400"}`}>{proj.desc}</p>
                  <div className="flex flex-wrap gap-1.5">
                    {proj.tech.map((t) => (
                      <span key={t} className={`text-[10px] font-mono px-2 py-0.5 rounded border ${
                        isLight 
                          ? "text-neutral-600 bg-neutral-100 border-neutral-200" 
                          : "text-neutral-300 bg-neutral-950 border-neutral-800"
                      }`}>
                        {t}
                      </span>
                    ))}
                  </div>
                </a>
              ))}
            </div>
          </div>
        );

      case "Experience":
        return (
          <div className="space-y-6">
            <div className="flex items-center space-x-3 mb-2">
              <Briefcase className="text-fuchsia-500" size={24} />
              <h3 className={`text-xl font-semibold font-outfit ${isLight ? "text-neutral-900" : "text-white"}`}>Professional Timeline</h3>
            </div>
            <div className={`relative border-l ml-3 pl-6 space-y-8 ${isLight ? "border-neutral-200" : "border-neutral-800"}`}>
              {experience.map((exp, idx) => (
                <div key={idx} className="relative group">
                  {/* Timeline bullet */}
                  <div className={`absolute -left-[31px] top-1.5 w-4 h-4 rounded-full border-2 border-fuchsia-500 group-hover:bg-fuchsia-500 transition-colors duration-300 ${
                    isLight ? "bg-white" : "bg-neutral-900"
                  }`} />
                  
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-2">
                    <div>
                      <h4 className={`font-bold font-outfit ${isLight ? "text-neutral-900" : "text-white"}`}>{exp.role}</h4>
                      <p className="text-fuchsia-400 text-sm font-outfit font-medium">{exp.company}</p>
                    </div>
                    <span className={`text-xs font-mono md:border md:px-3 md:py-1 md:rounded-full mt-1 md:mt-0 inline-block w-fit ${
                      isLight 
                        ? "text-neutral-600 md:bg-neutral-100 md:border-neutral-200" 
                        : "text-neutral-500 md:bg-neutral-900 md:border-neutral-800"
                    }`}>
                      {exp.duration}
                    </span>
                  </div>
                  <ul className={`list-disc list-inside space-y-1.5 pl-1 text-xs leading-relaxed font-outfit ${
                    isLight ? "text-neutral-600" : "text-neutral-400"
                  }`}>
                    {exp.points.map((pt, pIdx) => (
                      <li key={pIdx} className="marker:text-fuchsia-500">{pt}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        );

      case "Skills":
        return (
          <div className="space-y-8">
            {/* Skills Panel */}
            <div className="space-y-4">
              <div className="flex items-center space-x-3 mb-2">
                <Award className="text-fuchsia-500" size={24} />
                <h3 className={`text-xl font-semibold font-outfit ${isLight ? "text-neutral-900" : "text-white"}`}>Skills Inventory</h3>
              </div>
              <p className={`${isLight ? "text-neutral-600" : "text-neutral-400"} text-sm font-outfit`}>
                Crafting premium solutions with specialized technical competencies and design alignment.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                {skills.map((grp, idx) => (
                  <div key={idx} className={`border rounded-2xl p-5 ${isLight ? "bg-fuchsia-50/20 border-fuchsia-100" : "bg-neutral-900/40 border-neutral-850"}`}>
                    <h4 className="text-fuchsia-400 text-xs uppercase tracking-widest font-bold mb-3 font-outfit">{grp.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {grp.items.map((skill) => (
                        <span key={skill} className={`text-xs font-outfit px-3 py-1.5 rounded-xl hover:scale-105 transition-all border ${
                          isLight 
                            ? "text-neutral-800 bg-white border-neutral-200 shadow-sm hover:border-fuchsia-400" 
                            : "text-white bg-neutral-950 border border-neutral-800 hover:border-fuchsia-500/30"
                        }`}>
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Academic Qualifications & Certifications Grid */}
            <div className={`grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t ${isLight ? "border-neutral-100" : "border-neutral-900"}`}>
              {/* Education */}
              <div className="space-y-4">
                <h4 className={`text-md font-bold font-outfit flex items-center gap-2 ${isLight ? "text-neutral-900" : "text-white"}`}>
                  <span className="w-1.5 h-3 bg-fuchsia-500 rounded-full" /> Academic Qualifications
                </h4>
                <div className="space-y-3">
                  {educations.map((ede, idx) => (
                    <div key={idx} className={`border border-dashed rounded-xl p-4 ${
                      isLight ? "bg-fuchsia-50/10 border-fuchsia-100/70" : "bg-neutral-900/35 border-neutral-800/80"
                    }`}>
                      <p className={`text-xs font-bold font-outfit ${isLight ? "text-neutral-900" : "text-white"}`}>{ede.degree}</p>
                      <p className={`text-[11px] font-outfit mt-0.5 ${isLight ? "text-neutral-600" : "text-neutral-400"}`}>{ede.school}</p>
                      <span className={`text-[10px] font-mono mt-1 inline-block border px-2 py-0.5 rounded-full ${
                        isLight 
                          ? "bg-neutral-100 border-neutral-200 text-neutral-600" 
                          : "bg-neutral-950 border-neutral-850 text-neutral-500"
                      }`}>{ede.year}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Certifications */}
              <div className="space-y-4">
                <h4 className={`text-md font-bold font-outfit flex items-center gap-2 ${isLight ? "text-neutral-900" : "text-white"}`}>
                  <span className="w-1.5 h-3 bg-purple-500 rounded-full" /> Certifications
                </h4>
                <div className="space-y-3">
                  {certifications.map((cer, idx) => (
                    <div key={idx} className={`border border-dashed rounded-xl p-4 ${
                      isLight ? "bg-fuchsia-50/10 border-fuchsia-100/70" : "bg-neutral-900/35 border-neutral-800/80"
                    }`}>
                      <p className={`text-xs font-bold font-outfit ${isLight ? "text-neutral-900" : "text-white"}`}>{cer.title}</p>
                      <p className={`text-[11px] font-outfit mt-0.5 ${isLight ? "text-neutral-600" : "text-neutral-400"}`}>{cer.provider}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case "Contact":
      case "Leads":
        // View submitted leads and contact messages directly
        const leadsList = (() => {
          try {
            return JSON.parse(localStorage.getItem("portfolio_leads") || "[]");
          } catch {
            return [];
          }
        })();

        const contactsList = (() => {
          try {
            return JSON.parse(localStorage.getItem("portfolio_contacts") || "[]");
          } catch {
            return [];
          }
        })();

        return (
          <div className="space-y-8">
            <div className="flex items-center space-x-3 mb-2">
              <Terminal className="text-fuchsia-500" size={24} />
              <h3 className={`text-xl font-semibold font-outfit ${isLight ? "text-neutral-900" : "text-white"}`}>
                Lead Hub & Messages Console
              </h3>
            </div>
            <p className={`${isLight ? "text-neutral-600" : "text-neutral-400"} text-sm font-outfit`}>
              Review direct inquiries logged from the contact form and email newsletter subscribers stored locally.
            </p>

            {/* Direct Messages Section */}
            <div className="space-y-4">
              <h4 className={`text-xs font-mono uppercase tracking-widest border-b pb-2 ${
                isLight ? "text-neutral-800 border-neutral-100" : "text-white border-neutral-800"
              }`}>
                Direct Inquiries ({contactsList.length})
              </h4>
              {contactsList.length === 0 ? (
                <div className={`flex flex-col items-center justify-center py-6 space-y-2 border border-dashed rounded-2xl ${
                  isLight ? "bg-neutral-50/50 border-neutral-200 text-neutral-400" : "bg-neutral-950/20 border-neutral-850 text-neutral-600"
                }`}>
                  <HelpCircle size={20} />
                  <p className="text-xs font-outfit">No direct messages logged yet. Try sending a message using the form!</p>
                </div>
              ) : (
                <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
                  {contactsList.map((msg: any, iIdx: number) => (
                    <div key={iIdx} className={`p-4 rounded-2xl border transition-all text-left ${
                      isLight 
                        ? "bg-white border-neutral-200 hover:border-fuchsia-300" 
                        : "bg-neutral-900/40 border-neutral-850 hover:border-fuchsia-950/40"
                    }`}>
                      <div className="flex justify-between items-start mb-2 flex-wrap gap-2">
                        <div>
                          <p className={`text-xs font-bold font-outfit ${isLight ? "text-neutral-900" : "text-white"}`}>{msg.name}</p>
                          <p className="text-[10px] font-mono text-fuchsia-500">{msg.email}</p>
                        </div>
                        <span className="text-neutral-500 text-[9px] font-mono">
                          {new Date(msg.timestamp).toLocaleDateString()} at {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                        </span>
                      </div>
                      <p className={`text-xs font-outfit leading-relaxed ${isLight ? "text-neutral-600" : "text-neutral-300"}`}>
                        {msg.message}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Newsletter Subscriptions Section */}
            <div className="space-y-4 pt-4 border-t border-dashed border-inherit">
              <h4 className={`text-xs font-mono uppercase tracking-widest border-b pb-2 ${
                isLight ? "text-neutral-800 border-neutral-100" : "text-white border-neutral-800"
              }`}>
                Newsletter Subscriptions ({leadsList.length})
              </h4>
              {leadsList.length === 0 ? (
                <div className={`flex flex-col items-center justify-center py-6 space-y-2 border border-dashed rounded-2xl ${
                  isLight ? "bg-neutral-50/50 border-neutral-200 text-neutral-400" : "bg-neutral-950/20 border-neutral-850 text-neutral-600"
                }`}>
                  <HelpCircle size={20} />
                  <p className="text-xs font-outfit">No email subscriptions logged yet.</p>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-40 overflow-y-auto pr-1">
                  {leadsList.map((lead: any, iIdx: number) => (
                    <div key={iIdx} className={`flex items-center justify-between text-xs p-3 rounded-xl border ${
                      isLight 
                        ? "bg-white border-neutral-200" 
                        : "bg-neutral-900/30 border-neutral-850"
                    }`}>
                      <span className={`font-mono text-[11px] truncate ${isLight ? "text-neutral-800" : "text-neutral-200"}`}>{lead.email}</span>
                      <span className="text-neutral-500 text-[8px] font-mono shrink-0 ml-2">
                        {new Date(lead.timestamp).toLocaleDateString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>

          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Background Mask */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="absolute inset-0 bg-[#000000]/85 backdrop-blur-md cursor-pointer"
      />

      {/* Modal Card */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        transition={{ type: "spring", duration: 0.5 }}
        className={`relative w-full max-w-2xl border rounded-3xl p-6 md:p-8 z-10 max-h-[85vh] overflow-y-auto transition-colors duration-500 ${
          isLight
            ? "bg-white border-fuchsia-150 shadow-[0_20px_50px_rgba(168,85,247,0.06)]"
            : "bg-[#0b0b0f] border-fuchsia-950/50 shadow-[0_20px_50px_rgba(168,85,247,0.15)]"
        }`}
      >
        {/* Glowing border effects inside modal */}
        <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-fuchsia-500 to-transparent opacity-50" />

        {/* Close Button */}
        <button
          onClick={onClose}
          className={`absolute top-5 right-5 w-8 h-8 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
            isLight
              ? "bg-neutral-50 border-neutral-200 text-neutral-400 hover:text-neutral-800 hover:border-neutral-300"
              : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-700"
          }`}
        >
          <X size={14} />
        </button>

        {/* Floating Indicator */}
        <span className={`text-[10px] font-mono uppercase tracking-widest px-3 py-1 rounded-full border mb-4 inline-block transition-colors duration-500 ${
          isLight
            ? "text-fuchsia-700 bg-fuchsia-50 border-fuchsia-100/60"
            : "text-fuchsia-500 bg-fuchsia-950/20 border-fuchsia-800/25"
        }`}>
          Portfolio / {tabName}
        </span>

        {/* Main scrollable body */}
        <div className={`mt-2 transition-colors duration-500 ${isLight ? "text-neutral-800" : "text-white"}`}>
          {renderContent()}
        </div>

        {/* Footer info line */}
        <div className={`mt-8 pt-4 border-t flex items-center justify-between text-[11px] font-outfit transition-colors duration-500 ${
          isLight
            ? "border-neutral-100 text-neutral-400"
            : "border-neutral-900 text-neutral-500"
        }`}>
          <span>Ani Sajin Portfolio • Frontend Specialist</span>
          <span>© 2026 Studio</span>
        </div>
      </motion.div>
    </div>
  );
}
