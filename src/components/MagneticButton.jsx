import React, { useRef, useState } from "react";
import { motion, useSpring } from "framer-motion";

/**
 * High-End Webflow Button Interaction (inspired by button-interactions-p1)
 * 1. Magnetic pull tracking pointer position with spring physics
 * 2. Expanding radial circle fill wiping up smoothly on hover
 * 3. Dual vertical text-roll swap (primary slides -100% up, clone enters from +100% down)
 * 4. Micro-icon hover animation
 */
export default function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  target,
  rel,
  icon: Icon,
  variant = "primary", // 'primary' | 'glass'
  ...props
}) {
  const ref = useRef(null);
  const [hovered, setHovered] = useState(false);

  // Magnetic spring offsets
  const springConfig = { stiffness: 340, damping: 20, mass: 0.2 };
  const magX = useSpring(0, springConfig);
  const magY = useSpring(0, springConfig);

  const onMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left - rect.width / 2;
    const y = e.clientY - rect.top - rect.height / 2;
    magX.set(x * 0.28);
    magY.set(y * 0.28);
  };

  const onMouseLeave = () => {
    setHovered(false);
    magX.set(0);
    magY.set(0);
  };

  const Component = href ? motion.a : motion.button;

  // Base styling for variants
  const variantStyles =
    variant === "primary"
      ? "bg-gradient-to-r from-[#ff4da6] to-[#ff7a59] text-white shadow-xl shadow-pink-500/25 border border-pink-400/30"
      : "glass-card text-white hover:border-[#ff4da6]/50";

  return (
    <Component
      ref={ref}
      href={href}
      onClick={onClick}
      target={target}
      rel={rel}
      onMouseMove={onMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={onMouseLeave}
      style={{ x: magX, y: magY }}
      whileTap={{ scale: 0.95 }}
      data-magnetic="true"
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden select-none cursor-pointer ${variantStyles} ${className}`}
      {...props}
    >
      {/* Webflow Expanding Circle Fill Background */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-6 left-1/2 -translate-x-1/2 w-[160%] aspect-square rounded-full bg-white/20 scale-0 group-hover:scale-110 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] origin-bottom"
      />

      {/* Dual Text-Roll Container */}
      <div className="relative z-10 inline-flex items-center gap-2 overflow-hidden py-0.5">
        <div className="flex flex-col items-center">
          {/* Primary Text Layer */}
          <span
            className={`inline-flex items-center gap-2 font-semibold transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              hovered ? "-translate-y-[130%]" : "translate-y-0"
            }`}
          >
            {children}
            {Icon && <Icon className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />}
          </span>

          {/* Secondary Duplicate Roll Layer */}
          <span
            aria-hidden="true"
            className={`absolute top-0.5 inline-flex items-center gap-2 font-semibold transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
              hovered ? "translate-y-0 text-white" : "translate-y-[130%]"
            }`}
          >
            {children}
            {Icon && <Icon className="w-3.5 h-3.5 text-[#ffe4f2]" />}
          </span>
        </div>
      </div>
    </Component>
  );
}
