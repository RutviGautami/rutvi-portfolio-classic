import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Search, ArrowRight, X, Sparkles, ExternalLink, DoorOpen } from "lucide-react";
import { DOORS, PROFILE, PROJECTS } from "../data/portfolioData";

export default function CommandPalette({ open, onClose, onSelectProject, onNavigateDoor }) {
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
    { label: "Return to Atrium Overview (00)", type: "Atrium", doorId: null },
    ...DOORS.map((d) => ({
      label: `Door ${d.num}: ${d.name} (${d.dimension})`,
      type: "Room",
      doorId: d.id
    })),
    ...PROJECTS.map((p) => ({ label: p.title, type: "Project", project: p })),
    { label: "Open GitHub Profile", type: "External", href: PROFILE.github, external: true },
    { label: "Open LinkedIn Profile", type: "External", href: PROFILE.linkedin, external: true },
    { label: "Open TechFest Drive Portfolio", type: "External", href: PROFILE.techfestDrive, external: true }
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
    } else if ("doorId" in item && onNavigateDoor) {
      onNavigateDoor(item.doorId);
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
          className="fixed inset-0 z-[90] bg-[#0d0418]/80 backdrop-blur-md flex items-start justify-center pt-24 px-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: -18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: -18 }}
            transition={{ type: "spring", stiffness: 320, damping: 26 }}
            onClick={(e) => e.stopPropagation()}
            className="prism-border velvet-panel rounded-3xl max-w-xl w-full shadow-2xl overflow-hidden"
          >
            <div className="flex items-center gap-3 px-5 py-4 border-b border-pink-400/20">
              <Search className="w-4 h-4 text-[#ff5ca8] shrink-0" />
              <input
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Teleport to any Door (01-07), Project, or Profile..."
                className="flex-1 bg-transparent text-sm text-white placeholder-pink-200/45 focus:outline-none"
              />
              <button onClick={() => onClose(false)} className="text-pink-200/70 hover:text-white cursor-pointer">
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2.5 space-y-1">
              {filtered.map((item, idx) => (
                <button
                  key={`${item.label}-${idx}`}
                  onClick={() => runAction(item)}
                  className="w-full flex items-center justify-between px-3.5 py-2.5 rounded-2xl hover:bg-[#ff4da6]/15 text-left transition group cursor-pointer"
                >
                  <div className="flex items-center gap-2.5">
                    {item.type === "Room" || item.type === "Atrium" ? (
                      <DoorOpen className="w-3.5 h-3.5 text-[#ff8f5c] opacity-85" />
                    ) : (
                      <Sparkles className="w-3.5 h-3.5 text-[#ff5ca8] opacity-80 group-hover:opacity-100" />
                    )}
                    <span className="text-sm text-pink-50 group-hover:text-white">{item.label}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-medium px-2.5 py-0.5 rounded-full bg-white/5 text-pink-200 border border-pink-400/20">
                      {item.type}
                    </span>
                    {item.external ? (
                      <ExternalLink className="w-3.5 h-3.5 text-pink-300/60 group-hover:text-[#ff8f5c]" />
                    ) : (
                      <ArrowRight className="w-3.5 h-3.5 text-pink-300/60 group-hover:text-[#ff8f5c]" />
                    )}
                  </div>
                </button>
              ))}
              {filtered.length === 0 && (
                <div className="text-center py-6 text-xs text-pink-200/60">
                  No matching rooms or projects found.
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
