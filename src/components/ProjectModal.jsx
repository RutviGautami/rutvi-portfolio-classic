import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Layers, ExternalLink, CheckCircle2, Github } from "lucide-react";

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-panel rounded-3xl max-w-2xl w-full p-6 sm:p-8 border border-cyan-500/30 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="inline-block text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full bg-cyan-500/15 text-cyan-300 border border-cyan-500/30 mb-2">
                  {project.badge}
                </span>
                <h3 className="text-2xl font-bold text-white">{project.title}</h3>
                <p className="text-sm text-slate-400 mt-0.5">{project.subtitle}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-xl bg-slate-800/80 hover:bg-slate-700 text-slate-300 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-200 leading-relaxed">{project.summary}</p>

            {/* Architecture Pipeline */}
            <div className="rounded-2xl bg-slate-950/75 border border-slate-800 p-4">
              <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-cyan-300 mb-2">
                <Layers className="w-4 h-4" /> System Architecture Flow
              </div>
              <p className="text-xs font-mono text-slate-300 leading-relaxed">{project.architecture}</p>
            </div>

            {/* Key Engineering Highlights */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase tracking-wider text-slate-400">Key Engineering Highlights</h4>
              <ul className="space-y-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-slate-200">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <span>{h}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Stack */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {project.stack.map((tech) => (
                <span
                  key={tech}
                  className="text-xs font-mono px-2.5 py-1 rounded-lg bg-slate-900 border border-slate-700/80 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(project.externalUrl || project.repoUrl || project.liveUrl) && (
              <div className="pt-2 flex flex-wrap justify-end gap-3">
                {project.repoUrl && (
                  <a
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-100 font-semibold text-sm transition"
                  >
                    <Github className="w-4 h-4" /> View Source
                  </a>
                )}
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-semibold text-sm hover:opacity-90 transition"
                  >
                    Open Live App <ExternalLink className="w-4 h-4" />
                  </a>
                )}
                {project.externalUrl && (
                  <a
                    href={project.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-slate-950 font-semibold text-sm hover:opacity-90 transition"
                  >
                    Open TechFest Drive Portfolio <ExternalLink className="w-4 h-4" />
                  </a>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

