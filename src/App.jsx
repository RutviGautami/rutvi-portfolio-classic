import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence } from "framer-motion";
import { Compass, Github, Layers, Mail } from "lucide-react";

import IntroPreloader from "./components/IntroPreloader";
import DoorPortalView from "./components/DoorPortalView";
import ArchiveDialog from "./components/ArchiveDialog";
import { DoorEmblem, PenroseSeal } from "./components/PenroseSeal";
import { DOORS, PROFILE } from "./data/portfolioData";

function parseHashState() {
  const hash = window.location.hash || "";
  const match = hash.match(/^#\/door\/([a-z0-9-]+)(?:\/([a-z0-9-]+))?$/i);
  if (match && DOORS.some((d) => d.id === match[1])) {
    return { doorId: match[1], projectId: match[2] || null };
  }
  return { doorId: null, projectId: null };
}

function AstronomicalDial({ litIndex }) {
  const ticks = useMemo(() => {
    const pt = (deg, r) => {
      const rad = ((deg - 90) * Math.PI) / 180;
      return `${(500 + r * Math.cos(rad)).toFixed(1)} ${(500 + r * Math.sin(rad)).toFixed(1)}`;
    };

    let tickPath = "";
    for (let i = 0; i < 180; i++) {
      const rIn = i % 15 === 0 ? 446 : i % 5 === 0 ? 457 : 464;
      tickPath += `M${pt(i * 2, rIn)}L${pt(i * 2, 472)}`;
    }

    const numerals = DOORS.map((door, idx) => {
      const deg = (idx * 360) / DOORS.length;
      const outer = pt(deg, 482);
      const inner = pt(deg, 432);
      const [tx, ty] = pt(deg, 412).split(" ");
      return { id: door.id, roman: door.episode, lineD: `M${outer}L${inner}`, tx, ty };
    });

    return { tickPath, numerals };
  }, []);

  const pointerDeg = litIndex >= 0 ? (litIndex * 360) / DOORS.length : 0;

  return (
    <svg
      className={`dial ${litIndex >= 0 ? "is-pointing" : ""}`}
      viewBox="0 0 1000 1000"
      fill="none"
      aria-hidden="true"
      style={{ "--hand": `${pointerDeg}deg` }}
    >
      <g className="dial-turn">
        <circle cx="500" cy="500" r="472" />
        <path d={ticks.tickPath} />
      </g>
      <circle className="dial-faint" cx="500" cy="500" r="490" />
      <circle className="dial-faint" cx="500" cy="500" r="338" strokeDasharray="3 11" />
      <circle className="dial-faint" cx="500" cy="500" r="250" />
      <path className="dial-faint" d="M500 10V990M10 500H990" strokeDasharray="2 14" />
      <g className="dial-marks">
        {ticks.numerals.map((n) => (
          <g key={n.id}>
            <path d={n.lineD} />
            <text x={n.tx} y={n.ty}>
              {n.roman}
            </text>
          </g>
        ))}
      </g>
      <g className="dial-hand">
        <path d="M500 500V96" />
        <path d="m490 118 10-26 10 26" />
        <circle cx="500" cy="500" r="7" />
      </g>
    </svg>
  );
}

export default function App() {
  const [route, setRoute] = useState(parseHashState);
  const [litIdx, setLitIdx] = useState(-1);
  const [hoverLocked, setHoverLocked] = useState(false);
  const [archiveOpen, setArchiveOpen] = useState(false);
  const timerRef = useRef(null);

  const navigateDoor = (doorId, projectId = null) => {
    setArchiveOpen(false);
    const nextHash = doorId
      ? projectId
        ? `#/door/${doorId}/${projectId}`
        : `#/door/${doorId}`
      : "#/";
    if (window.location.hash !== nextHash) {
      window.location.hash = nextHash;
    }
    setRoute({ doorId, projectId });
  };

  useEffect(() => {
    const onHash = () => setRoute(parseHashState());
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  // Gentle auto-cycle across the 7 doors on the Colonnade hub (exact 4.8s rhythm from home.js)
  useEffect(() => {
    if (route.doorId || hoverLocked) {
      clearTimeout(timerRef.current);
      return;
    }
    timerRef.current = setTimeout(() => {
      setLitIdx((prev) => (prev + 1) % DOORS.length);
    }, 4800);
    return () => clearTimeout(timerRef.current);
  }, [route.doorId, hoverLocked, litIdx]);

  // Global keyboard shortcut (Ctrl+K or '/' opens Archive Dialog)
  useEffect(() => {
    const onKey = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setArchiveOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const litDoor = litIdx >= 0 ? DOORS[litIdx] : null;
  const captionKey = litDoor ? litDoor.id : "default";
  const captionLabel = litDoor
    ? `${litDoor.episode} · ${litDoor.title.toUpperCase()} · ${litDoor.itemCountLabel.toUpperCase()}`
    : "SEVEN REWRITTEN DISCIPLINES";
  const captionLines = litDoor
    ? litDoor.poeticLines
    : ["Seven doors, seven architectures of engineering.", "Open any one, and step inside the work."];

  return (
    <>
      <IntroPreloader />

      {route.doorId ? (
        <DoorPortalView
          key={route.doorId}
          doorId={route.doorId}
          initialProjectId={route.projectId}
          onNavigateDoor={navigateDoor}
          onOpenArchive={() => setArchiveOpen(true)}
        />
      ) : (
        <main className="home-shell">
          {/* Top-Right Minimal Utility Toolbar */}
          <div className="toolbar">
            <button
              type="button"
              onClick={() => setArchiveOpen(true)}
              className="icon-action"
              title="Browse Archive & Projects (Ctrl+K)"
              aria-label="Browse Archive"
            >
              <Layers className="w-[18px] h-[18px]" strokeWidth={1.3} />
            </button>
            <button
              type="button"
              onClick={() => navigateDoor("roles")}
              className="icon-action"
              title="Career Roles & Fit"
              aria-label="Career Roles"
            >
              <Compass className="w-[18px] h-[18px]" strokeWidth={1.3} />
            </button>
            <a
              href={PROFILE.github}
              target="_blank"
              rel="noreferrer"
              className="icon-action"
              title="GitHub"
              aria-label="GitHub"
            >
              <Github className="w-[18px] h-[18px]" strokeWidth={1.3} />
            </a>
            <button
              type="button"
              onClick={() => navigateDoor("threshold")}
              className="icon-action"
              title="Contact Threshold"
              aria-label="Contact"
            >
              <Mail className="w-[18px] h-[18px]" strokeWidth={1.3} />
            </button>
          </div>

          {/* Center Monumental Brand & Penrose Seal */}
          <header className="hero-brand">
            <button
              type="button"
              onClick={() => {
                setHoverLocked(false);
                setLitIdx(-1);
              }}
              className="seal-btn"
              aria-label={PROFILE.name}
            >
              <PenroseSeal className="seal" animated />
            </button>
            <p className="hero-eyebrow">SYSTEMS · INTELLIGENCE · DATA · FIELD</p>
            <h1 className="hero-title">{PROFILE.name}</h1>
          </header>

          {/* The Stage: Rotating Brass Dial + Horizon Floor Grid + 7 Arched Doors */}
          <div className="stage">
            <AstronomicalDial litIndex={litIdx} />
            <div className="floor" aria-hidden="true" />

            <nav
              className="colonnade"
              aria-label="Seven Architectural Series"
              onPointerLeave={() => setHoverLocked(false)}
            >
              {DOORS.map((door, idx) => {
                const isLit = idx === litIdx;
                return (
                  <button
                    key={door.id}
                    type="button"
                    onClick={() => navigateDoor(door.id)}
                    onPointerEnter={(e) => {
                      if (e.pointerType !== "touch") {
                        setHoverLocked(true);
                        setLitIdx(idx);
                      }
                    }}
                    onFocus={() => {
                      setHoverLocked(true);
                      setLitIdx(idx);
                    }}
                    onBlur={() => setHoverLocked(false)}
                    className={`door ${isLit ? "is-lit" : ""}`}
                    style={{ "--tone": door.tone }}
                    aria-label={`${door.episode} · ${door.title}`}
                  >
                    <span className="door-light" aria-hidden="true" />
                    <span className="door-number" aria-hidden="true">
                      {door.episode}
                    </span>
                    <span className="door-emblem" aria-hidden="true">
                      <DoorEmblem doorId={door.id} />
                    </span>
                    <h2 className="door-name">{door.shortTitle}</h2>
                    <span className="door-count" aria-hidden="true">
                      {door.itemCountLabel}
                    </span>
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Cross-Fading Poetic Stanza Caption */}
          <section className="caption" aria-live="polite">
            <div key={captionKey} className="caption-enter">
              <p className="caption-label">{captionLabel}</p>
              <p className="caption-text">
                {captionLines[0]}
                <br />
                {captionLines[1]}
              </p>
            </div>
          </section>

          <footer className="home-footer">
            2026 © DESIGN / CODE BY {PROFILE.name.toUpperCase()} · {PROFILE.institution}
          </footer>
        </main>
      )}

      <AnimatePresence>
        <ArchiveDialog
          open={archiveOpen}
          onClose={() => setArchiveOpen(false)}
          activeDoorId={route.doorId}
          onSelectDoor={navigateDoor}
          onSelectProject={(proj) => navigateDoor(proj.doorId, proj.id)}
        />
      </AnimatePresence>
    </>
  );
}
