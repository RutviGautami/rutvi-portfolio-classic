import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ArrowUp, Cpu } from "lucide-react";

/**
 * Floating Techfest-inspired Cyber HUD Telemetry Widget + Subtle CRT Scanline Layer.
 */
export default function CyberHudOverlay({ onOpenPalette }) {
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const update = () => {
      const doc = document.documentElement;
      const max = doc.scrollHeight - window.innerHeight;
      const next = max > 0 ? Math.min(100, Math.max(0, Math.round((window.scrollY / max) * 100))) : 0;
      setPct(next);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);

  return (
    <>
      <div className="fixed inset-0 z-10 scanline-overlay opacity-70" />

      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.5, duration: 0.7 }}
        className="fixed bottom-4 right-4 z-40 hidden sm:flex items-center gap-2 glass-panel hud-frame rounded-2xl px-3.5 py-2 border border-cyan-500/30 shadow-xl"
      >
        <div className="relative w-7 h-7 flex items-center justify-center">
          <span className="absolute inset-0 rounded-full border border-dashed border-cyan-400/50 animate-spin-slow" />
          <Cpu className="w-3.5 h-3.5 text-cyan-300" />
        </div>

        <button
          onClick={onOpenPalette}
          className="text-left cursor-pointer pr-1"
          title="Open Quick Command Palette (Ctrl+K)"
        >
          <div className="text-[9px] font-mono uppercase tracking-[0.2em] text-slate-400">
            TELEMETRY // HUD
          </div>
          <div className="font-cyber text-xs font-bold text-cyan-300 tabular-nums">
            SCROLL {String(pct).padStart(3, "0")}%
          </div>
        </button>

        <button
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          className="p-1.5 rounded-xl bg-slate-900/90 border border-slate-700/80 text-slate-300 hover:text-cyan-300 hover:border-cyan-400/50 transition cursor-pointer"
          title="Back to Top"
        >
          <ArrowUp className="w-3.5 h-3.5" />
        </button>
      </motion.div>
    </>
  );
}
