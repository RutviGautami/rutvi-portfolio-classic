import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";

export default function ClickShockwave() {
  const [waves, setWaves] = useState([]);

  useEffect(() => {
    const onClick = (e) => {
      const id = Date.now() + Math.random();
      setWaves((prev) => [...prev.slice(-4), { id, x: e.clientX, y: e.clientY }]);
      setTimeout(() => {
        setWaves((prev) => prev.filter((w) => w.id !== id));
      }, 700);
    };

    window.addEventListener("pointerdown", onClick);
    return () => window.removeEventListener("pointerdown", onClick);
  }, []);

  return (
    <div className="fixed inset-0 pointer-events-none z-[95] overflow-hidden">
      <AnimatePresence>
        {waves.map((w) => (
          <motion.span
            key={w.id}
            initial={{ scale: 0, opacity: 0.8 }}
            animate={{ scale: 3.4, opacity: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
            style={{ left: w.x - 24, top: w.y - 24 }}
            className="absolute w-12 h-12 rounded-full border border-cyan-400/80 shadow-[0_0_20px_rgba(56,189,248,0.65)]"
          />
        ))}
      </AnimatePresence>
    </div>
  );
}

