import React, { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { ChevronDown, ChevronUp } from "lucide-react";

export const CHAPTERS = [
  { id: "top", num: "01", label: "Intro" },
  { id: "kinetic-statement", num: "02", label: "Overview" },
  { id: "roles", num: "03", label: "Career Tracks" },
  { id: "projects", num: "04", label: "Creations" },
  { id: "experience", num: "05", label: "Journey" },
  { id: "skills", num: "06", label: "Arsenal" },
  { id: "contact", num: "07", label: "Connect" }
];

export default function ScrollSnapRail() {
  const [activeId, setActiveId] = useState(CHAPTERS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.target.id) {
            setActiveId(entry.target.id);
          }
        });
      },
      { threshold: 0.35 }
    );

    CHAPTERS.forEach((ch) => {
      const el = document.getElementById(ch.id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const activeIdx = Math.max(
    0,
    CHAPTERS.findIndex((c) => c.id === activeId)
  );

  const jumpTo = (idx) => {
    const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, idx));
    const target = document.getElementById(CHAPTERS[clamped].id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.target.tagName === "INPUT" || e.target.tagName === "TEXTAREA") return;
      if (e.key === "PageDown") {
        e.preventDefault();
        jumpTo(activeIdx + 1);
      } else if (e.key === "PageUp") {
        e.preventDefault();
        jumpTo(activeIdx - 1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeIdx]);

  return (
    <aside
      aria-label="Section Scroll Snap Navigation"
      className="fixed right-4 top-1/2 -translate-y-1/2 z-40 hidden lg:flex flex-col items-center gap-2 velvet-panel rounded-full py-3 px-2 border border-pink-400/25 shadow-2xl"
    >
      <button
        onClick={() => jumpTo(activeIdx - 1)}
        disabled={activeIdx === 0}
        className="p-1 text-pink-200/70 hover:text-white disabled:opacity-25 transition cursor-pointer"
        title="Previous Chapter"
      >
        <ChevronUp className="w-3.5 h-3.5" />
      </button>

      <div className="flex flex-col items-center gap-2 py-1">
        {CHAPTERS.map((ch, idx) => {
          const isActive = ch.id === activeId;
          return (
            <button
              key={ch.id}
              onClick={() => jumpTo(idx)}
              className="group relative flex items-center justify-center w-6 h-6 cursor-pointer"
              title={`${ch.num} · ${ch.label}`}
            >
              {/* Hover label pill */}
              <span className="pointer-events-none absolute right-9 px-2.5 py-1 rounded-full velvet-panel border border-pink-400/30 text-[10px] font-bold uppercase tracking-wider text-pink-100 whitespace-nowrap opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition">
                {ch.num} · {ch.label}
              </span>

              {isActive && (
                <motion.span
                  layoutId="snapRailActive"
                  transition={{ type: "spring", stiffness: 360, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-br from-[#ff4da6] to-[#ff8f5c] shadow-[0_0_12px_rgba(255,77,166,0.75)]"
                />
              )}
              <span
                className={`relative z-10 text-[9px] font-mono font-bold transition ${
                  isActive ? "text-white" : "text-pink-200/60 group-hover:text-white"
                }`}
              >
                {ch.num}
              </span>
            </button>
          );
        })}
      </div>

      <button
        onClick={() => jumpTo(activeIdx + 1)}
        disabled={activeIdx === CHAPTERS.length - 1}
        className="p-1 text-pink-200/70 hover:text-white disabled:opacity-25 transition cursor-pointer"
        title="Next Chapter"
      >
        <ChevronDown className="w-3.5 h-3.5" />
      </button>
    </aside>
  );
}
