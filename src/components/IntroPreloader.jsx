import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroPreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1050;
    let raf;

    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      setProgress(Math.round(eased * 100));
      if (t < 1) {
        raf = requestAnimationFrame(tick);
      } else {
        setTimeout(() => {
          setVisible(false);
          if (onComplete) onComplete();
        }, 160);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  const statusText =
    progress < 35
      ? "INITIALIZING CYBER GRID..."
      : progress < 72
        ? "MOUNTING 3D GYROSCOPE CORE..."
        : "SYNCING ENGINEERING TELEMETRY...";

  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.72, ease: [0.76, 0, 0.24, 1] }
          }}
          className="fixed inset-0 z-[100] bg-[#03050f] cyber-grid flex flex-col items-center justify-center px-6 select-none overflow-hidden"
        >
          <div className="absolute inset-0 scanline-overlay opacity-70" />

          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            className="relative text-center space-y-5 max-w-sm w-full glass-panel hud-frame rounded-3xl p-8 border border-cyan-500/30 shadow-2xl"
          >
            <div className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.26em] text-cyan-400 uppercase">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              RUTVI.DEV // SECTOR 01
            </div>

            {/* Concentric SVG Cyber Ring + Percentage */}
            <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
              <svg className="w-36 h-36 -rotate-90" viewBox="0 0 132 132">
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  stroke="rgba(51, 65, 85, 0.6)"
                  strokeWidth="4"
                  fill="none"
                />
                <circle
                  cx="66"
                  cy="66"
                  r={radius}
                  stroke="url(#preloaderGrad)"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                  fill="none"
                  strokeDasharray={circumference}
                  strokeDashoffset={strokeDashoffset}
                />
                <defs>
                  <linearGradient id="preloaderGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#22d3ee" />
                    <stop offset="50%" stopColor="#818cf8" />
                    <stop offset="100%" stopColor="#ec4899" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <span className="font-cyber text-3xl font-extrabold text-white tabular-nums">
                  {String(progress).padStart(3, "0")}
                  <span className="text-cyan-400 text-lg">%</span>
                </span>
              </div>
            </div>

            <div className="text-[11px] font-mono text-slate-400 tracking-wider">
              {statusText}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
