import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function IntroPreloader({ onComplete }) {
  const [step, setStep] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t1 = setTimeout(() => setStep(1), 240);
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
          initial={{ clipPath: "circle(120% at 50% 50%)" }}
          exit={{
            clipPath: "circle(0% at 50% 50%)",
            transition: { duration: 0.78, ease: [0.76, 0, 0.24, 1] }
          }}
          className="fixed inset-0 z-[100] bg-[#0d0418] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
        >
          <div
            className="absolute w-[480px] h-[480px] rounded-full blur-[120px] opacity-55"
            style={{
              background:
                "radial-gradient(circle, rgba(255,92,168,0.34), rgba(168,85,247,0.22), rgba(255,143,92,0.14), transparent 72%)"
            }}
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="relative text-center space-y-4 max-w-md w-full"
          >
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-white/5 border border-pink-400/30 text-[11px] uppercase tracking-[0.28em] text-pink-200 font-semibold">
              <span className="w-1.5 h-1.5 rounded-full bg-[#ff5ca8] animate-ping" />
              Built With Confidence
            </div>

            <div className="text-4xl sm:text-5xl font-display font-bold tracking-tight text-white">
              Rutvi{" "}
              <span className="font-editorial italic font-semibold text-gradient text-5xl sm:text-6xl">
                Gautami
              </span>
            </div>

            <div className="w-52 mx-auto h-[2px] rounded-full bg-white/10 overflow-hidden">
              <motion.div
                initial={{ scaleX: 0 }}
                animate={{ scaleX: step >= 1 ? 1 : 0.25 }}
                transition={{ duration: 0.72, ease: [0.16, 1, 0.3, 1] }}
                className="h-full origin-left bg-gradient-to-r from-[#ff4da6] via-[#ff8f5c] to-[#c084fc]"
              />
            </div>

            <div className="text-xs tracking-[0.2em] text-pink-200/75 uppercase">
              Engineer · Innovator · Problem Solver
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
