import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroPreloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const start = performance.now();
    const duration = 1150;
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
        }, 180);
      }
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.75, ease: [0.76, 0, 0.24, 1] }
          }}
          className="fixed inset-0 z-[100] bg-[#03050f] flex flex-col items-center justify-center px-6 select-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center space-y-5 max-w-sm w-full"
          >
            <div className="inline-flex items-center gap-2 text-xs font-mono tracking-[0.25em] text-cyan-400 uppercase">
              <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              Rutvi.dev // Booting Portfolio
            </div>

            <div className="text-5xl sm:text-6xl font-display font-bold text-white tabular-nums">
              {String(progress).padStart(3, "0")}
              <span className="text-cyan-400 text-3xl">%</span>
            </div>

            <div className="h-[3px] w-full bg-slate-800/90 rounded-full overflow-hidden">
              <motion.div
                style={{ width: `${progress}%` }}
                className="h-full bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500 shadow-[0_0_16px_rgba(56,189,248,0.85)]"
              />
            </div>

            <div className="text-[11px] font-mono text-slate-500">
              LOADING FULL-STACK &amp; AI WORKSPACE...
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

