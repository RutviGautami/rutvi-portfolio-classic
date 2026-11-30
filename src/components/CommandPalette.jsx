import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Compass, FolderGit2, Search, X } from "lucide-react";
import { CHAPTERS, PROJECTS } from "../data/portfolioData";

export default function CommandPalette({ open, onClose, onSelectProject }) {
  const [query, setQuery] = useState("");

  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        onClose(!open);
      } else if (e.key === "Escape" && open) {
        onClose(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const q = query.trim().toLowerCase();
  const matchedChapters = CHAPTERS.filter(
    (c) => !q || c.label.toLowerCase().includes(q)
  );
  const matchedProjects = PROJECTS.filter(
    (p) =>
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.stack.some((t) => t.toLowerCase().includes(q))
  );

  const jumpTo = (id) => {
    onClose(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => onClose(false)}
          className="fixed inset-0 z-50 bg-[#080311]/80 backdrop-blur-md flex items-start justify-center pt-20 p-4"
        >
          <motion.div
            initial={{ opacity: 0, y: -12, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.97 }}
            transition={{ duration: 0.2 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card rounded-2xl max-w-xl w-full overflow-hidden shadow-2xl"
          >
            <div className="flex items-center gap-3 px-4 py-3.5 border-b border-pink-300/15">
              <Search className="w-4 h-4 text-[#ff78bc]" />
              <input
                autoFocus
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search projects, skills, or sections..."
                className="w-full bg-transparent text-sm text-white placeholder:text-pink-200/50 focus:outline-none"
              />
              <button
                type="button"
                onClick={() => onClose(false)}
                className="p-1 text-pink-200/70 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-3 space-y-4">
              {matchedChapters.length > 0 && (
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-pink-200/55 px-2 pb-1.5">
                    Chapters
                  </div>
                  <div className="space-y-1">
                    {matchedChapters.map((c) => (
                      <button
                        key={c.id}
                        type="button"
                        onClick={() => jumpTo(c.id)}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-pink-500/15 text-sm text-pink-50 cursor-pointer transition"
                      >
                        <span className="flex items-center gap-2.5">
                          <Compass className="w-3.5 h-3.5 text-[#ff8a5c]" />
                          {c.num} · {c.label}
                        </span>
                        <ArrowRight className="w-3.5 h-3.5 text-pink-200/50" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {matchedProjects.length > 0 && (
                <div>
                  <div className="text-[11px] uppercase tracking-wider text-pink-200/55 px-2 pb-1.5">
                    Projects ({matchedProjects.length})
                  </div>
                  <div className="space-y-1">
                    {matchedProjects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => {
                          onClose(false);
                          onSelectProject(p);
                        }}
                        className="w-full flex items-center justify-between px-3 py-2 rounded-xl hover:bg-pink-500/15 text-left cursor-pointer transition"
                      >
                        <span className="flex items-center gap-2.5 min-w-0">
                          <FolderGit2 className="w-3.5 h-3.5 text-[#ff4da6] shrink-0" />
                          <span className="text-sm text-white truncate">{p.title}</span>
                        </span>
                        <span className="text-[11px] font-mono text-pink-200/60 ml-3 shrink-0">
                          {p.category}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
