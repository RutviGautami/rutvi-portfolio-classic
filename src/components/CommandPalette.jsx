import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ArrowRight, X, Sparkles, ExternalLink } from "lucide-react";
import { PROFILE, PROJECTS } from "../data/portfolioData";

export default function CommandPalette({ open, onClose, onSelectProject }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onClose(open ? false : true);
      } else if (e.key === "Escape" && open) {
        onClose(false);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const actions = [
    { label: "Jump to Roles (SWE / ML / Data / Full-Stack)", type: "Section", href: "#roles" },
    { label: "Jump to Featured Projects", type: "Section", href: "#projects" },
    { label: "Jump to Experience & Leadership", type: "Section", href: "#experience" },
    { label: "Jump to Technical Skills", type: "Section", href: "#skills" },
    { label: "Jump to Contact", type: "Section", href: "#contact" },
    { label: "Open GitHub Profile", type: "External", href: PROFILE.github, external: true },
    { label: "Open LinkedIn Profile", type: "External", href: PROFILE.linkedin, external: true },
    { label: "Open TechFest Drive Portfolio", type: "External", href: PROFILE.techfestDrive, external: true },
    ...PROJECTS.map((p) => ({ label: p.title, type: "Project", project: p }))
  ];

  const q = query.trim().toLowerCase();
  const filtered = actions.filter(
    (a) => !q || a.label.toLowerCase().includes(q) || a.type.toLowerCase().includes(q)
  );

  const runAction = (item) => {
    onClose(false);
    setQuery("");
    if (item.project) {
      onSelectProject(item.project);
    } else if (item.external) {
      window.open(item.href, "_blank", "noreferrer");
    } else if (item.href) {
      const el = document.querySelector(item.href);
      if (el) el.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onClose(false)}
          className="fixed inset-0 z-[90] bg-slate-950/75 backdrop-blur-md flex items-start justify-center pt-24 px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -18 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel rounded-2xl max-w-xl w-full border border-cyan-500/35 shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-slate-800">
              <Search className="w-4 h-4 text-cyan-400 shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, sections, GitHub, TechFest..."
                className="flex-1 bg-transparent text-sm text-white placeholder-slate-500 focus:outline-none"
              />
              <button onClick={() => onClose(false)} className="text-slate-400 hover:text-white">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-1">
              {filtered.map((item, idx) => (
                <button
                  key={`${item.label}-${idx}`}
                  onClick={() => runAction(item)}
                  className="w-full flex items-center justify-between px-3 py-2.5 rounded-xl hover:bg-cyan-500/15 text-left transition group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    <Sparkles className="w-3.5 h-3.5 text-cyan-400 opacity-75 group-hover:opacity-100" />
                    <span className="text-sm text-slate-200 group-hover:text-white">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-900 text-slate-400 border border-slate-800">
                      {item.type}
                    </span>
                    {item.external ? (
                      <ExternalLink className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-300" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 text-slate-500 group-hover:text-cyan-300" />
                    )}
                  </div>
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="text-center py-6 text-xs font-mono text-slate-500">
                  No matching commands found.
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

