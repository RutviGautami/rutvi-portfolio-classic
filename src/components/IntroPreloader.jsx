import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroPreloader({ onComplete }) {
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 220);
    const t2 = setTimeout(() => {
      setVisible(false);
      if (onComplete) onComplete();
    }, 1050);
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
            clipPath: "inset(0% 50% 0% 50%)",
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] }
          }}
          className="fixed inset-0 z-[100] bg-[#080312] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
        >
          {/* Architectural Portal Arch Glow */}
          <div
            className="absolute w-64 h-96 rounded-t-full border border-pink-400/20 opacity-70"
            style={{
              background:
                "radial-gradient(circle at 50% 35%, rgba(255,77,166,0.2), rgba(168,85,247,0.08), transparent 72%)"
            }}
          />

          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative text-center space-y-4 max-w-md w-full"
          >
            <div className="text-[11px] uppercase tracking-[0.38em] text-pink-200/75 font-semibold">
              Seven Architectural Rooms
            </div>

            <div className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-white">
              Rutvi{" "}
              <span className="font-editorial italic font-semibold text-gradient text-5xl sm:text-6xl">
                Gautami
              </span>
            </div>

            <div className="w-48 mx-auto h-[2px] rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: step >= 1 ? 1 : 0.2 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="h-full origin-center bg-gradient-to-r from-[#ff4da6] via-[#ff8f5c] to-[#c084fc]"
              />
            </div>

            <div className="text-[11px] tracking-[0.24em] text-pink-200/70 uppercase">
              Entering Spatial Portfolio
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
