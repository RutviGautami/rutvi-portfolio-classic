import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Awwwards-Style Adaptive Pill & Halo Cursor:
 * Morphs into a crisp context pill ("Inspect ✦" / "Open ↗") on interactive targets.
 */
export default function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [cursorLabel, setCursorLabel] = useState("");
  const [clicked, setClicked] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 250, damping: 24, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 250, damping: 24, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    setEnabled(true);

    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const labelEl = e.target.closest("[data-cursor]");
      const target = e.target.closest("a, button, [data-magnetic]");
      setCursorLabel(labelEl ? labelEl.getAttribute("data-cursor") : "");
      setHovered(Boolean(target || labelEl));
    };

    const down = () => setClicked(true);
    const up = () => setClicked(false);

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
    };
  }, [mouseX, mouseY]);

  if (!enabled) return null;

  return (
    <>
      <motion.div
        style={{ x: mouseX, y: mouseY, translateX: "-50%", translateY: "-50%" }}
        animate={{ scale: clicked ? 0.65 : cursorLabel ? 0 : hovered ? 1.5 : 1 }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-[#ff5ca8] pointer-events-none z-[99] shadow-[0_0_12px_rgba(255,92,168,0.8)]"
      />
      <motion.div
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          width: cursorLabel ? 92 : hovered ? 52 : 34,
          height: cursorLabel ? 32 : hovered ? 52 : 34,
          borderRadius: 999,
          scale: clicked ? 0.88 : 1,
          backgroundColor: cursorLabel ? "rgba(255, 77, 166, 0.92)" : "rgba(255, 77, 166, 0)",
          borderColor: hovered ? "rgba(255, 143, 92, 0.9)" : "rgba(255, 92, 168, 0.55)"
        }}
        transition={{ type: "spring", stiffness: 320, damping: 26 }}
        className="fixed top-0 left-0 border pointer-events-none z-[98] flex items-center justify-center overflow-hidden"
      >
        {cursorLabel && (
          <span className="text-[11px] font-bold tracking-wider uppercase text-[#140520] whitespace-nowrap">
            {cursorLabel}
          </span>
        )}
      </motion.div>
    </>
  );
}
