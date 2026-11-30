import React, { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, ExternalLink, Github, Layers, X } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  useEffect(() => {
    if (!project) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#080311]/82 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 8 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card rounded-3xl max-w-2xl w-full max-h-[88vh] overflow-y-auto p-6 sm:p-8 space-y-5 relative shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close modal"
              className="absolute top-5 right-5 p-2 rounded-full bg-white/5 border border-pink-300/20 text-pink-100 hover:border-[#ff4da6] hover:text-white cursor-pointer transition"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="space-y-1.5 pr-10">
              <span
                className={`inline-block text-[11px] font-semibold px-3 py-1 rounded-full border ${project.accentChip}`}
              >
                {project.badge}
              </span>
              <h3 className="text-2xl sm:text-3xl font-display font-bold text-white pt-1">
                {project.title}
              </h3>
              <p className="text-xs text-pink-200/70">{project.subtitle}</p>
            </div>

            <p className="text-sm sm:text-base text-pink-50/90 leading-relaxed">{project.summary}</p>

            <div className="rounded-2xl bg-[#0e071d]/90 border border-pink-400/20 p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#ff8a5c]">
                <Layers className="w-3.5 h-3.5" /> Architecture Flow
              </div>
              <p className="text-xs font-mono text-pink-100/85 leading-relaxed">
                {project.architecture}
              </p>
            </div>

            <div className="space-y-2.5">
              <div className="text-xs uppercase tracking-wider text-pink-200/70 font-semibold">
                Key Engineering Outcomes
              </div>
              <ul className="space-y-2.5">
                {project.highlights.map((item, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-pink-50/90 leading-relaxed">
                    <CheckCircle2 className="w-4 h-4 text-[#ff4da6] shrink-0 mt-1" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-2 border-t border-pink-300/15">
              {project.stack.map((t) => (
                <span
                  key={t}
                  className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-pink-100"
                >
                  {t}
                </span>
              ))}
            </div>

            <div className="flex flex-wrap gap-3 pt-2">
              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff7a59] text-white font-bold text-xs shadow-lg shadow-pink-500/25 hover:opacity-95 transition"
                >
                  Live Demo <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
              {project.repoUrl && (
                <a
                  href={project.repoUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 border border-pink-300/25 text-white font-semibold text-xs hover:border-[#ff4da6] transition"
                >
                  <Github className="w-3.5 h-3.5 text-[#ff8a5c]" /> Source Code
                </a>
              )}
              {project.externalUrl && (
                <a
                  href={project.externalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff7a59] text-white font-bold text-xs"
                >
                  Open Drive Suite <ExternalLink className="w-3.5 h-3.5" />
                </a>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
