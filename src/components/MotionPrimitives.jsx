import React, { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export const easeExpo = [0.16, 1, 0.3, 1];

/**
 * Slides text cleanly upward out of an overflow mask when scrolled into view.
 */
export function MaskedReveal({ children, delay = 0, className = "" }) {
  return (
    <span className={`inline-block overflow-hidden align-bottom ${className}`}>
      <motion.span
        initial={{ y: "110%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.72, delay, ease: easeExpo }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Glass card with viewport entrance, smooth 3D pointer tilt, and radial coral-pink spotlight sheen.
 */
export function MotionTiltCard({
  children,
  className = "",
  delay = 0,
  onClick,
  disableTilt = false
}) {
  const cardRef = useRef(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, mx: 50, my: 50, hovering: false });

  const handleMouseMove = (e) => {
    if (disableTilt || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    setTilt({
      rx: (0.5 - py) * 7,
      ry: (px - 0.5) * 8,
      mx: px * 100,
      my: py * 100,
      hovering: true
    });
  };

  const handleMouseLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, hovering: false }));
  };

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 26, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.14 }}
      transition={{ duration: 0.6, delay, ease: easeExpo }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onClick={onClick}
      animate={{
        rotateX: tilt.rx,
        rotateY: tilt.ry,
        y: tilt.hovering ? -4 : 0
      }}
      style={{ transformPerspective: 900 }}
      className={`glass-card relative overflow-hidden ${className}`}
    >
      {/* Pointer spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-300"
        style={{
          opacity: tilt.hovering ? 1 : 0,
          background: `radial-gradient(320px circle at ${tilt.mx}% ${tilt.my}%, rgba(255, 77, 166, 0.14), rgba(255, 122, 89, 0.06) 45%, transparent 72%)`
        }}
      />
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
}

/**
 * Counts a metric value smoothly upward when scrolled into view.
 */
export function AnimatedStatValue({ rawValue }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [display, setDisplay] = useState(rawValue);

  useEffect(() => {
    if (!inView) return;
    const match = rawValue.match(/^(\d+(?:\.\d+)?)(.*)$/);
    if (!match) return;
    const target = parseFloat(match[1]);
    const suffix = match[2] || "";
    const decimals = (match[1].split(".")[1] || "").length;
    const duration = 950;
    const start = performance.now();

    let raf;
    const step = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - t, 3);
      const val = (target * eased).toFixed(decimals);
      setDisplay(`${val}${suffix}`);
      if (t < 1) raf = requestAnimationFrame(step);
      else setDisplay(rawValue);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, rawValue]);

  return <span ref={ref}>{display}</span>;
}
