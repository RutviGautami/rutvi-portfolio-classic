import React from "react";
import { motion } from "framer-motion";

export default function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        animate={{ x: [0, 50, -30, 0], y: [0, -40, 30, 0], scale: [1, 1.18, 0.92, 1] }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-24 -left-20 w-[48vw] h-[48vw] max-w-[620px] max-h-[620px] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, rgba(56,189,248,0.22), transparent 70%)" }}
      />
      <motion.div
        animate={{ x: [0, -60, 40, 0], y: [0, 45, -35, 0], scale: [1, 0.9, 1.15, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[28%] -right-24 w-[45vw] h-[45vw] max-w-[560px] max-h-[560px] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, rgba(168,85,247,0.22), transparent 70%)" }}
      />
      <motion.div
        animate={{ x: [0, 40, -25, 0], y: [0, -30, 45, 0], scale: [1, 1.12, 0.95, 1] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-24 left-[20%] w-[44vw] h-[44vw] max-w-[520px] max-h-[520px] rounded-full blur-[110px]"
        style={{ background: "radial-gradient(circle, rgba(236,72,153,0.16), transparent 70%)" }}
      />
    </div>
  );
}

