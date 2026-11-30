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
            className="px-4 py-2 rounded-full velvet-panel text-xs font-medium text-pink-50 whitespace-nowrap hover:border-[#ff5ca8]/65 hover:text-[#ffd6eb] transition"
          >
            <span className="text-[#ff6bb5] mr-2">✿</span>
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
      <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#0d0418] to-transparent z-10" />
      <div className="pointer-events-none absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#0d0418] to-transparent z-10" />
      <MarqueeTrack items={ROW_ONE} />
      <MarqueeTrack items={ROW_TWO} reverse />
    </div>
  );
}
