import React from "react";

const ROW_ONE = [
  "ASP.NET Core 10",
  "React 19",
  "Python FastAPI",
  "Node.js & Express",
  "SQL Server",
  "PostgreSQL",
  "MongoDB",
  "Scikit-learn",
  "Librosa"
];

const ROW_TWO = [
  "JWT & Refresh Auth",
  "Framer Motion",
  "Tailwind CSS v4",
  "Leaflet GIS",
  "Gemini RAG",
  "FluentValidation",
  "PDF.js & JSZip",
  "Recharts",
  "Data Structures"
];

function MarqueeTrack({ items, reverse = false }) {
  const repeated = [...items, ...items, ...items];
  return (
    <div className="overflow-hidden select-none group">
      <div
        className={`flex gap-3 w-max ${
          reverse ? "animate-marquee-reverse" : "animate-marquee"
        } group-hover:[animation-play-state:paused]`}
      >
        {repeated.map((item, i) => (
          <span
            key={`${item}-${i}`}
            className="px-4 py-2 rounded-xl glass-panel border border-slate-800/90 text-xs font-mono text-slate-200 whitespace-nowrap hover:border-cyan-400/60 hover:text-cyan-300 transition"
          >
            <span className="text-cyan-400 mr-1.5">#</span>
            {item}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechMarquee() {
  return (
    <div className="space-y-3 py-2 relative">
      <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#050816] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#050816] to-transparent z-10" />
      <MarqueeTrack items={ROW_ONE} />
      <MarqueeTrack items={ROW_TWO} reverse />
    </div>
  );
}

