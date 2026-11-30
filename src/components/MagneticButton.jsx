import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Webflow button-interactions-p1 inspired button:
 * 1. Pointer-entry-aware circular radial fill bubble expanding from exact mouse coordinates.
 * 2. Smooth dual-layer vertical text/icon slide swap inside an overflow-hidden mask.
 * 3. Elastic magnetic cursor follow and spring press feedback.
 */
export default function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  target,
  rel,
  strength = 0.26,
  fillClass = "bg-gradient-to-r from-[#ff4da6] via-[#ff7b5c] to-[#c084fc]"
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [origin, setOrigin] = useState({ x: 50, y: 50 });
  const [hovered, setHovered] = useState(false);

  const updatePointerOrigin = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const py = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setOrigin({ x: px, y: py });
  };

  const handleEnter = (e) => {
    updatePointerOrigin(e);
    setHovered(true);
  };

  const handleMove = (e) => {
    const el = ref.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const dx = e.clientX - (rect.left + rect.width / 2);
    const dy = e.clientY - (rect.top + rect.height / 2);
    setOffset({ x: dx * strength, y: dy * strength });
    updatePointerOrigin(e);
  };

  const reset = () => {
    setOffset({ x: 0, y: 0 });
    setHovered(false);
  };

  const Tag = href ? motion.a : motion.button;

  // Detect if button already has bright gradient fill so hover swaps to bright pearl/rose sheen instead
  const isGradientSolid = className.includes("bg-gradient-to-r");
  const bubbleClass = isGradientSolid
    ? "bg-white/25"
    : fillClass;

  return (
    <Tag
      ref={ref}
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      data-magnetic
      onMouseEnter={handleEnter}
      onMouseMove={handleMove}
      onMouseLeave={reset}
      animate={{ x: offset.x, y: offset.y }}
      whileTap={{ scale: 0.94 }}
      transition={{ type: "spring", stiffness: 320, damping: 18 }}
      className={`group relative overflow-hidden inline-flex items-center justify-center ${className}`}
    >
      {/* Pointer-Origin Expanding Circle Fill */}
      <span
        aria-hidden="true"
        style={{
          left: `${origin.x}%`,
          top: `${origin.y}%`,
          transform: hovered
            ? "translate(-50%, -50%) scale(2.65)"
            : "translate(-50%, -50%) scale(0)"
        }}
        className={`pointer-events-none absolute w-full aspect-square rounded-full transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${bubbleClass}`}
      />

      {/* Webflow Dual-Layer Vertical Slide Text Swap */}
      <span className="relative z-10 inline-flex items-center justify-center overflow-hidden">
        <span className="inline-flex items-center gap-2 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:-translate-y-[135%]">
          {children}
        </span>
        <span
          aria-hidden="true"
          className="absolute inset-0 inline-flex items-center justify-center gap-2 translate-y-[135%] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0"
        >
          {children}
        </span>
      </span>
    </Tag>
  );
}
