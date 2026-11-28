import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

export default function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [clicked, setClicked] = useState(false);

  const mouseX = useMotionValue(-100);
  const mouseY = useMotionValue(-100);

  const ringX = useSpring(mouseX, { stiffness: 260, damping: 24, mass: 0.5 });
  const ringY = useSpring(mouseY, { stiffness: 260, damping: 24, mass: 0.5 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;
    setEnabled(true);

    const move = (e) => {
      mouseX.set(e.clientX);
      mouseY.set(e.clientY);
      const target = e.target.closest("a, button, [data-magnetic]");
      setHovered(Boolean(target));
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
        animate={{ scale: clicked ? 0.65 : hovered ? 1.6 : 1 }}
        transition={{ duration: 0.15 }}
        className="fixed top-0 left-0 w-2.5 h-2.5 rounded-full bg-cyan-300 pointer-events-none z-[99] mix-blend-difference"
      />
      <motion.div
        style={{ x: ringX, y: ringY, translateX: "-50%", translateY: "-50%" }}
        animate={{
          scale: clicked ? 0.85 : hovered ? 1.75 : 1,
          borderColor: hovered ? "rgba(236, 72, 153, 0.85)" : "rgba(56, 189, 248, 0.55)"
        }}
        transition={{ duration: 0.2 }}
        className="fixed top-0 left-0 w-9 h-9 rounded-full border pointer-events-none z-[98]"
      />
    </>
  );
}

