import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroPreloader({ onComplete }) {
  const [phase, setPhase] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t1 = setTimeout(() => setPhase(1), 220);
    const t2 = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 1100);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [onComplete]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ clipPath: "inset(0% 0% 0% 0%)" }}
          exit={{
            clipPath: "inset(0% 0% 100% 0%)",
            transition: { duration: 0.85, ease: [0.76, 0, 0.24, 1] }
          }}
          className="fixed inset-0 z-[100] bg-[#04040a] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
        >
          {/* Ambient radial aura behind curtain monogram */}
          <div
            className="absolute w-[420px] h-[420px] rounded-full blur-[120px] opacity-40"
            style={{ background: "radial-gradient(circle, rgba(244,197,106,0.28), rgba(167,139,250,0.12), transparent 70%)" }}
          />

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="relative text-center space-y-4 max-w-md w-full"
          >
            <div className="text-[11px] uppercase tracking-[0.42em] text-[#f4c56a]/80 font-medium">
              Portfolio Exhibition
            </div>

            <div className="text-3xl sm:text-5xl font-display font-bold tracking-tight text-white">
              Rutvi{" "}
              <span className="font-editorial italic font-semibold text-gold text-4xl sm:text-6xl">
                Gautami
              </span>
            </div>

            {/* Golden expanding hairline rule */}
            <div className="w-56 mx-auto h-[1px] bg-white/10 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: phase >= 1 ? 1 : 0.2 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="h-full origin-center bg-gradient-to-r from-transparent via-[#f4c56a] to-transparent"
              />
            </div>

            <div className="text-xs tracking-[0.22em] text-slate-400 uppercase">
              Software · Machine Learning · Data
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
