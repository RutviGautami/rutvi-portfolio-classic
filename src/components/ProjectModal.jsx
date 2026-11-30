import React from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Layers, ExternalLink, CheckCircle2, Github } from "lucide-react";
import MagneticButton from "./MagneticButton";

export default function ProjectModal({ project, onClose }) {
  return (
    <AnimatePresence>
      {project && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-50 bg-[#0b0314]/85 backdrop-blur-lg flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 24 }}
            transition={{ type: "spring", stiffness: 280, damping: 24 }}
            onClick={(e) => e.stopPropagation()}
            className="prism-border velvet-panel rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl space-y-5 max-h-[90vh] overflow-y-auto"
          >
            <div className="flex justify-between items-start gap-4">
              <div>
                <span className="inline-block text-[11px] font-semibold uppercase tracking-wider px-3 py-1 rounded-full bg-[#ff4da6]/15 text-[#ffb3d9] border border-[#ff4da6]/35 mb-2">
                  {project.badge}
                </span>
                <h3 className="text-2xl font-display font-bold text-white">{project.title}</h3>
                <p className="text-sm text-pink-200/75 mt-0.5">{project.subtitle}</p>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full bg-white/5 hover:bg-pink-500/20 border border-white/10 text-pink-100 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-pink-50/90 leading-relaxed">{project.summary}</p>

            {/* Architecture Pipeline */}
            <div className="rounded-2xl bg-[#140724]/80 border border-pink-400/20 p-4">
              <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#ff8f5c] mb-2">
                <Layers className="w-4 h-4" /> System Architecture Flow
              </div>
              <p className="text-xs font-mono text-pink-100/90 leading-relaxed">{project.architecture}</p>
            </div>

            {/* Key Engineering Highlights */}
            <div className="space-y-2">
              <h4 className="text-xs font-semibold uppercase tracking-wider text-pink-200/75">
                Key Engineering Highlights
              </h4>
              <ul className="space-y-2">
                {project.highlights.map((h, i) => (
                  <li key={i} className="flex items-start gap-2.5 text-sm text-pink-50/90">
                    <CheckCircle2 className="w-4 h-4 text-[#ff5ca8] shrink-0 mt-0.5" />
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
                  className="text-xs px-3 py-1 rounded-full bg-white/5 border border-pink-300/20 text-pink-100"
                >
                  {tech}
                </span>
              ))}
            </div>

            {(project.externalUrl || project.repoUrl || project.liveUrl) && (
              <div className="pt-2 flex flex-wrap justify-end gap-3">
                {project.repoUrl && (
                  <MagneticButton
                    href={project.repoUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-white/5 border border-white/15 text-white font-semibold text-sm transition"
                  >
                    <Github className="w-4 h-4" /> View Source
                  </MagneticButton>
                )}
                {project.liveUrl && (
                  <MagneticButton
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff4da6] via-[#ff7b5c] to-[#c084fc] text-white font-bold text-sm transition"
                  >
                    Open Live App <ExternalLink className="w-4 h-4" />
                  </MagneticButton>
                )}
                {project.externalUrl && (
                  <MagneticButton
                    href={project.externalUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff4da6] via-[#ff7b5c] to-[#c084fc] text-white font-bold text-sm transition"
                  >
                    Open TechFest Drive Portfolio <ExternalLink className="w-4 h-4" />
                  </MagneticButton>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
