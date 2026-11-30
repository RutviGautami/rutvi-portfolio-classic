import React from "react";
import { motion } from "framer-motion";

export default function BackgroundOrbs() {
  return (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Magenta Rose Bloom */}
      <motion.div
        animate={{ x: [0, 75, -45, 0], y: [0, -50, 40, 0], scale: [1, 1.2, 0.92, 1] }}
        transition={{ duration: 17, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -top-28 -left-24 w-[52vw] h-[52vw] max-w-[660px] max-h-[660px] rounded-full blur-[125px]"
        style={{ background: "radial-gradient(circle, rgba(255, 61, 154, 0.28), transparent 70%)" }}
      />
      {/* Electric Orchid Bloom */}
      <motion.div
        animate={{ x: [0, -70, 40, 0], y: [0, 55, -35, 0], scale: [1, 0.9, 1.18, 1] }}
        transition={{ duration: 21, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[18%] -right-28 w-[50vw] h-[50vw] max-w-[620px] max-h-[620px] rounded-full blur-[125px]"
        style={{ background: "radial-gradient(circle, rgba(168, 85, 247, 0.28), transparent 70%)" }}
      />
      {/* Sunset Coral & Mint Accent */}
      <motion.div
        animate={{ x: [0, 55, -35, 0], y: [0, -40, 50, 0], scale: [1, 1.15, 0.94, 1] }}
        transition={{ duration: 24, repeat: Infinity, ease: "easeInOut" }}
        className="absolute -bottom-28 left-[12%] w-[46vw] h-[46vw] max-w-[560px] max-h-[560px] rounded-full blur-[125px]"
        style={{ background: "radial-gradient(circle, rgba(255, 132, 92, 0.22), transparent 70%)" }}
      />
      <motion.div
        animate={{ x: [0, -40, 50, 0], y: [0, -30, 35, 0], scale: [0.95, 1.14, 1, 0.95] }}
        transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
        className="absolute top-[60%] right-[12%] w-[36vw] h-[36vw] max-w-[440px] max-h-[440px] rounded-full blur-[120px]"
        style={{ background: "radial-gradient(circle, rgba(52, 211, 153, 0.14), transparent 70%)" }}
      />
    </div>
  );
}
