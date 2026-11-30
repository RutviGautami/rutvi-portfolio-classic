import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Grid2X2, Home, List, Search, X } from "lucide-react";
import { DOORS, PROJECTS } from "../data/portfolioData";
import { MiniArchitectureGlyph } from "./PenroseSeal";

/**
 * Spatial Archive Dialog (#scene-menu from incredible-space.com)
 * Browse every architectural room and engineered system with 1px SVG glyphs,
 * list/thumbnail modes, search, and series rail.
 */
export default function ArchiveDialog({
  open,
  onClose,
  activeDoorId,
  onSelectDoor,
  onSelectProject
}) {
  const [seriesFilter, setSeriesFilter] = useState("all");
  const [query, setQuery] = useState("");
  const [viewMode, setViewMode] = useState("thumbs");

  useEffect(() => {
    if (!open) return;
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onClose]);

  const filteredProjects = PROJECTS.filter((p) => {
    const matchesSeries = seriesFilter === "all" || p.doorId === seriesFilter;
    const q = query.trim().toLowerCase();
    const matchesQuery =
      !q ||
      p.title.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.stack.some((t) => t.toLowerCase().includes(q));
    return matchesSeries && matchesQuery;
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="museum-backdrop"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 6 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className="museum-dialog"
            role="dialog"
            aria-label="Space Archive"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[rgba(216,202,163,0.16)] pb-3 mb-4 pr-10">
              <span className="font-ui-caps text-[11px] text-[#d5b579]">Space Archive</span>
              <span className="font-code text-[11px] text-[#a3a79f]">
                {String(filteredProjects.length).padStart(2, "0")} SPACES · VII DOORS
              </span>
            </div>
            <button onClick={onClose} className="museum-close" aria-label="Close archive">
              <X className="w-4 h-4" />
            </button>

            {/* Controls Row: Home + Search + View Toggle */}
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onSelectDoor(null);
                }}
                title="Return to Colonnade Home"
                className="inline-flex items-center gap-2 px-3 py-2 border border-[rgba(216,202,163,0.2)] text-[#d5b579] hover:border-[#d5b579] text-xs font-ui-caps cursor-pointer transition"
              >
                <Home className="w-3.5 h-3.5" />
                <span>Home</span>
              </button>

              <label className="flex-1 min-w-[200px] flex items-center gap-2.5 px-3 py-2 border border-[rgba(216,202,163,0.2)] bg-[#0b1114] focus-within:border-[#d5b579]">
                <Search className="w-3.5 h-3.5 text-[#a3a79f]" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search spaces, stacks, or domains..."
                  className="w-full bg-transparent text-xs font-sans text-[#e9e4d7] placeholder:text-[#a3a79f]/70 focus:outline-none"
                />
              </label>

              <div className="flex border border-[rgba(216,202,163,0.2)]">
                <button
                  type="button"
                  onClick={() => setViewMode("list")}
                  aria-pressed={viewMode === "list"}
                  className={`p-2 cursor-pointer transition ${
                    viewMode === "list"
                      ? "bg-[#d5b579]/20 text-[#f3e4c3]"
                      : "text-[#a3a79f] hover:text-[#e9e4d7]"
                  }`}
                  title="List view"
                >
                  <List className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode("thumbs")}
                  aria-pressed={viewMode === "thumbs"}
                  className={`p-2 cursor-pointer transition ${
                    viewMode === "thumbs"
                      ? "bg-[#d5b579]/20 text-[#f3e4c3]"
                      : "text-[#a3a79f] hover:text-[#e9e4d7]"
                  }`}
                  title="Thumbnails view"
                >
                  <Grid2X2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Body: Left Series Rail + Right Options */}
            <div className="grid md:grid-cols-12 gap-5 overflow-hidden min-h-0 flex-1">
              <div className="md:col-span-4 border-r border-[rgba(216,202,163,0.14)] pr-3 overflow-y-auto space-y-1">
                <button
                  type="button"
                  onClick={() => setSeriesFilter("all")}
                  className={`w-full text-left px-3 py-2 text-xs font-ui-caps cursor-pointer transition border ${
                    seriesFilter === "all"
                      ? "border-[#d5b579]/50 bg-[#d5b579]/12 text-[#f3e4c3]"
                      : "border-transparent text-[#a3a79f] hover:text-[#e9e4d7]"
                  }`}
                >
                  All Series · VII Doors
                </button>
                {DOORS.map((d) => {
                  const isCurrentRoom = activeDoorId === d.id;
                  return (
                    <div key={d.id} className="flex items-center gap-1">
                      <button
                        type="button"
                        onClick={() => setSeriesFilter(d.id)}
                        className={`flex-1 text-left px-3 py-2 text-xs cursor-pointer transition border flex items-center justify-between ${
                          seriesFilter === d.id
                            ? "border-[#d5b579]/50 bg-[#d5b579]/12 text-[#f3e4c3]"
                            : "border-transparent text-[#a3a79f] hover:text-[#e9e4d7]"
                        }`}
                      >
                        <span className="font-serif-editorial text-sm">
                          <span className="font-code text-[11px] text-[#c7a96b] mr-2">{d.episode}</span>
                          {d.shortTitle}
                        </span>
                        <span
                          className="w-2 h-2 rounded-full"
                          style={{ background: d.tone, opacity: isCurrentRoom ? 1 : 0.45 }}
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onSelectDoor(d.id);
                        }}
                        title={`Enter Door ${d.episode}`}
                        className="px-2 py-2 text-[10px] font-ui-caps text-[#c7a96b] hover:bg-[#d5b579]/10 border border-transparent hover:border-[#d5b579]/30 cursor-pointer"
                      >
                        Enter
                      </button>
                    </div>
                  );
                })}
              </div>

              <div className="md:col-span-8 overflow-y-auto pr-1">
                {filteredProjects.length === 0 ? (
                  <p className="text-sm text-[#a3a79f] italic py-8 text-center">
                    No matching architectural spaces found.
                  </p>
                ) : (
                  <div
                    className={
                      viewMode === "thumbs"
                        ? "grid sm:grid-cols-2 gap-3"
                        : "divide-y divide-[rgba(216,202,163,0.12)]"
                    }
                  >
                    {filteredProjects.map((proj) => (
                      <button
                        key={proj.id}
                        type="button"
                        onClick={() => {
                          onClose();
                          if (onSelectProject) {
                            onSelectProject(proj);
                          } else {
                            onSelectDoor(proj.doorId, proj.id);
                          }
                        }}
                        className={
                          viewMode === "thumbs"
                            ? "text-left p-3.5 border border-[rgba(216,202,163,0.16)] bg-[#0c1317]/80 hover:border-[#d5b579]/60 hover:bg-[#131e24] transition flex items-start gap-3.5 cursor-pointer group"
                            : "w-full text-left py-3 px-2 hover:bg-[#d5b579]/8 transition flex items-center gap-4 cursor-pointer group"
                        }
                      >
                        <div className="w-10 h-12 shrink-0 text-[#c7a96b] group-hover:text-[#f0dcb2] transition">
                          <MiniArchitectureGlyph id={proj.id} />
                        </div>
                        <div className="min-w-0 flex-1">
                          <div className="font-code text-[10px] tracking-widest text-[#c7a96b] uppercase">
                            {proj.code} / {proj.category}
                          </div>
                          <div className="font-serif-editorial text-base text-[#e9e4d7] truncate mt-0.5">
                            {proj.shortName}
                          </div>
                          <div className="font-sans text-[11px] text-[#a3a79f] truncate">
                            {proj.title}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
