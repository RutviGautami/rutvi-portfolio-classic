import React, { useRef, useState } from "react";
import { motion } from "framer-motion";

/**
 * Magnetic CTA button with expanding circle/wash hover fill and spring tilt pull.
 */
export default function MagneticButton({
  children,
  className = "",
  href,
  onClick,
  ...props
}) {
  const ref = useRef(null);
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const Component = href ? motion.a : motion.button;

  const onMouseMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    const dx = ((e.clientX - rect.left) / rect.width - 0.5) * 9;
    const dy = ((e.clientY - rect.top) / rect.height - 0.5) * 7;
    setOffset({ x: dx, y: dy });
  };

  const onMouseLeave = () => setOffset({ x: 0, y: 0 });

  return (
    <Component
      ref={ref}
      href={href}
      onClick={onClick}
      onMouseMove={onMouseMove}
      onMouseLeave={onMouseLeave}
      animate={{ x: offset.x, y: offset.y }}
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.96 }}
      transition={{ type: "spring", stiffness: 320, damping: 20 }}
      className={`group relative inline-flex items-center justify-center gap-2 overflow-hidden ${className}`}
      {...props}
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-10 left-1/2 -translate-x-1/2 w-[150%] h-24 rounded-full scale-0 group-hover:scale-125 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] bg-white/18"
      />
      <span className="relative z-10 inline-flex items-center gap-2 transition-transform duration-300 group-hover:-translate-y-0.5">
        {children}
      </span>
    </Component>
  );
}
