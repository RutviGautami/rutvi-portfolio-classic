import React, { useEffect, useState } from "react";
import { CHAPTERS } from "../data/portfolioData";

/**
 * Compact Right-Side Scroll-Snap Chapter Rail
 * Tracks visible section via IntersectionObserver and glides smoothly to any chapter.
 */
export default function ScrollSnapRail() {
  const [activeId, setActiveId] = useState(CHAPTERS[0].id);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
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

  const scrollToChapter = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <aside
      aria-label="Chapter Switcher"
      className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col gap-2.5 nav-glass rounded-full py-3.5 px-2.5 shadow-xl"
    >
      {CHAPTERS.map((ch) => {
        const active = ch.id === activeId;
        return (
          <button
            key={ch.id}
            type="button"
            onClick={() => scrollToChapter(ch.id)}
            title={`${ch.num} · ${ch.label}`}
            className="group relative flex items-center justify-center cursor-pointer"
          >
            <span
              className={`block rounded-full transition-all duration-300 ${
                active
                  ? "w-2.5 h-6 bg-gradient-to-b from-[#ff4da6] to-[#ff7a59] shadow-[0_0_12px_rgba(255,77,166,0.65)]"
                  : "w-2 h-2 bg-pink-200/30 group-hover:bg-pink-200/75"
              }`}
            />
            <span className="pointer-events-none opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 transition-all duration-200 absolute right-8 whitespace-nowrap px-2.5 py-1 rounded-md bg-[#160b29] border border-pink-400/25 text-[11px] font-medium text-pink-100 shadow-lg">
              {ch.num} · {ch.label}
            </span>
          </button>
        );
      })}
    </aside>
  );
}
