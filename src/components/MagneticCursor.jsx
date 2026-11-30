import React, { useEffect, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

/**
 * Premium Custom Fluid Cursor inspired by Blaise Posmyouck & Awwwards portfolios.
 * - Smooth spring-lag tracking
 * - Morphs scale, border glow & color when hovering buttons, links, cards, or [data-cursor]
 * - Renders dynamic contextual text tags ("OPEN", "VIEW", "EXPLORE", "COPY")
 * - Expands on click with a shockwave ripple ring
 * - Automatically disables on touch/mobile devices
 */
export default function MagneticCursor() {
  const [enabled, setEnabled] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [cursorText, setCursorText] = useState("");
  const [clicked, setClicked] = useState(false);

  const rawX = useMotionValue(-100);
  const rawY = useMotionValue(-100);

  // High responsiveness + buttery smooth spring
  const springX = useSpring(rawX, { stiffness: 450, damping: 28, mass: 0.2 });
  const springY = useSpring(rawY, { stiffness: 450, damping: 28, mass: 0.2 });

  // Outer follower dot with slightly more inertia
  const trailX = useSpring(rawX, { stiffness: 220, damping: 24, mass: 0.5 });
  const trailY = useSpring(rawY, { stiffness: 220, damping: 24, mass: 0.5 });

  useEffect(() => {
    // Check if device supports fine hover (desktop)
    const isPointerFine = window.matchMedia("(pointer: fine)").matches;
    if (!isPointerFine) return;
    setEnabled(true);

    const onMouseMove = (e) => {
      rawX.set(e.clientX);
      rawY.set(e.clientY);

      const target = e.target;
      if (!target) return;

      const interactive = target.closest(
        'button, a, input, select, textarea, [data-cursor], [data-magnetic], .glass-card, [role="button"]'
      );

      if (interactive) {
        setHovered(true);
        const tag = interactive.getAttribute("data-cursor");
        if (tag) {
          setCursorText(tag);
        } else if (interactive.closest("#projects")) {
          setCursorText("VIEW");
        } else if (interactive.closest("#roles")) {
          setCursorText("TRACK");
        } else if (interactive.tagName === "BUTTON" || interactive.tagName === "A") {
          setCursorText("");
        } else {
          setCursorText("");
        }
      } else {
        setHovered(false);
        setCursorText("");
      }
    };

    const onMouseDown = () => {
      setClicked(true);
      setTimeout(() => setClicked(false), 240);
    };

    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mousedown", onMouseDown);

    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mousedown", onMouseDown);
    };
  }, [rawX, rawY]);

  if (!enabled) return null;

  return (
    <>
      {/* Precision center dot */}
      <motion.div
        aria-hidden="true"
        style={{
          x: springX,
          y: springY,
          translateX: "-50%",
          translateY: "-50%"
        }}
        animate={{
          scale: clicked ? 0.6 : hovered ? (cursorText ? 0 : 1.4) : 1,
          opacity: 1
        }}
        className="pointer-events-none fixed top-0 left-0 z-[100] w-2 h-2 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff7a59] shadow-[0_0_8px_rgba(255,77,166,0.9)]"
      />

      {/* Fluid outer ring / capsule that morphs over interactive elements */}
      <motion.div
        aria-hidden="true"
        style={{
          x: trailX,
          y: trailY,
          translateX: "-50%",
          translateY: "-50%"
        }}
        animate={{
          width: cursorText ? 68 : hovered ? 46 : 28,
          height: cursorText ? 68 : hovered ? 46 : 28,
          borderColor: hovered ? "rgba(255, 122, 89, 0.85)" : "rgba(255, 77, 166, 0.45)",
          backgroundColor: cursorText
            ? "rgba(255, 77, 166, 0.22)"
            : hovered
            ? "rgba(255, 77, 166, 0.12)"
            : "rgba(255, 77, 166, 0.03)",
          scale: clicked ? 1.3 : 1
        }}
        transition={{ type: "spring", stiffness: 350, damping: 25 }}
        className="pointer-events-none fixed top-0 left-0 z-[99] rounded-full border backdrop-blur-[2px] flex items-center justify-center shadow-[0_0_20px_rgba(255,77,166,0.2)]"
      >
        {cursorText && (
          <motion.span
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.6 }}
            className="text-[9px] font-mono font-bold tracking-widest text-white drop-shadow"
          >
            {cursorText}
          </motion.span>
        )}
      </motion.div>
    </>
  );
}
