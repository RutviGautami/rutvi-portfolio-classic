import React from "react";
import { motion } from "framer-motion";

export default function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      <motion.div
        animate={{ x: [0, 60, -35, 0], y: [0, -45, 35, 0], scale: [1, 1.15, 0.94, 1] }}
        transition={{ duration: 22, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-32 -left-24 w-[52vw] h-[52vw] max-w-[680px] max-h-[680px] rounded-full blur-[130px]"
        style={{ background: "radial-gradient(circle, rgba(244,197,106,0.13), transparent 70%)" }}
      />
      <motion.div
        animate={{ x: [0, -65, 35, 0], y: [0, 50, -35, 0], scale: [1, 0.92, 1.14, 1] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[22%] -right-28 w-[48vw] h-[48vw] max-w-[620px] max-h-[620px] rounded-full blur-[130px]"
        style={{ background: "radial-gradient(circle, rgba(139,92,246,0.18), transparent 70%)" }}
      />
      <motion.div
        animate={{ x: [0, 45, -30, 0], y: [0, -35, 50, 0], scale: [1, 1.12, 0.95, 1] }}
        transition={{ duration: 28, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-28 left-[18%] w-[46vw] h-[46vw] max-w-[580px] max-h-[580px] rounded-full blur-[135px]"
        style={{ background: "radial-gradient(circle, rgba(244,114,182,0.11), transparent 70%)" }}
      />
    </div>
  );
}
