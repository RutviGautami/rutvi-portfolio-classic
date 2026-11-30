import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PenroseSeal } from "./PenroseSeal";

/**
 * Architectural Penrose Seal Loader & Room Transition Veil
 * Matches incredible-space.com's quiet brass seal orbit and 1px progress sweep.
 */
export default function IntroPreloader({ label = "Rutvi Gautami", series = "SEVEN REWRITTEN DISCIPLINES", onDone }) {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const t = setTimeout(() => {
      setVisible(false);
      onDone?.();
    }, 1050);
    return () => clearTimeout(t);
  }, [onDone]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          className="is-loader-veil"
          role="status"
          aria-live="polite"
        >
          <div>
            <div className="loader-orbit" aria-hidden="true">
              <div className="loader-ring" />
              <div className="loader-seal-center">
                <PenroseSeal className="w-full h-full" />
              </div>
            </div>
            <p className="loader-title">{label}</p>
            <div className="loader-series">{series}</div>
            <div className="loader-track" aria-hidden="true" />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
