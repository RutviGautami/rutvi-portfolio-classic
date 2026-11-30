import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Check,
  Code2,
  Copy,
  ExternalLink,
  FileText,
  Gauge,
  Github,
  HelpCircle,
  Home,
  Layers,
  Linkedin,
  Maximize2,
  Minimize2,
  Minus,
  Pause,
  Play,
  Plus,
  Sun,
  Volume2,
  VolumeX,
  X
} from "lucide-react";

import SpatialWorldCanvas from "./SpatialWorldCanvas";
import { PenroseSeal } from "./PenroseSeal";
import { DOORS, EXPERIENCE, PROFILE, PROJECTS, SKILLS, TARGET_ROLES } from "../data/portfolioData";

const LIGHTING_ORDER = [
  { id: "default", label: "Ink Slate" },
  { id: "sunset", label: "Brass Dusk" },
  { id: "night", label: "Deep Nocturne" },
  { id: "snow", label: "Arctic Snow" }
];

const SPEEDS = [0.5, 1, 2];

export default function DoorPortalView({
  doorId,
  initialProjectId = null,
  onNavigateDoor,
  onOpenArchive
}) {
  const doorIndex = Math.max(0, DOORS.findIndex((d) => d.id === doorId));
  const door = DOORS[doorIndex] || DOORS[0];
  const prevDoor = DOORS[(doorIndex - 1 + DOORS.length) % DOORS.length];
  const nextDoor = DOORS[(doorIndex + 1) % DOORS.length];

  const roomProjects = PROJECTS.filter((p) => door.projectIds.includes(p.id));

  const [progress, setProgress] = useState(0.18);
  const [playing, setPlaying] = useState(true);
  const [speedIdx, setSpeedIdx] = useState(1);
  const [zoom, setZoom] = useState(1);
  const [lightingIdx, setLightingIdx] = useState(door.id === "polar" ? 3 : 0);
  const [notesOpen, setNotesOpen] = useState(Boolean(initialProjectId));
  const [helpOpen, setHelpOpen] = useState(false);
  const [selectedProjId, setSelectedProjId] = useState(
    initialProjectId || roomProjects[0]?.id || PROJECTS[0].id
  );
  const [selectedRoleId, setSelectedRoleId] = useState(TARGET_ROLES[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [soundOn, setSoundOn] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);

  const audioCtxRef = useRef(null);
  const oscRef = useRef(null);

  useEffect(() => {
    setSelectedProjId(initialProjectId || roomProjects[0]?.id || PROJECTS[0].id);
    if (initialProjectId) setNotesOpen(true);
  }, [doorId, initialProjectId]);

  // Perpetual mechanism auto-advance of Metamorphosis when playing
  useEffect(() => {
    if (!playing) return;
    let raf;
    let last = performance.now();
    const tick = (now) => {
      const dt = Math.min(0.05, (now - last) * 0.001);
      last = now;
      setProgress((prev) => {
        const next = prev + dt * 0.045 * SPEEDS[speedIdx];
        return next > 1 ? 0 : next;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing, speedIdx]);

  // Optional gentle ambient drone synthesis (Web Audio API, muted by default)
  const toggleSound = () => {
    if (!soundOn) {
      try {
        const Ctx = window.AudioContext || window.webkitAudioContext;
        const ctx = audioCtxRef.current || new Ctx();
        audioCtxRef.current = ctx;
        if (ctx.state === "suspended") ctx.resume();

        const osc = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc2.type = "triangle";
        osc.frequency.value = 110 + doorIndex * 12;
        osc2.frequency.value = 165 + doorIndex * 18;
        gain.gain.value = 0.028;

        osc.connect(gain);
        osc2.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc2.start();
        oscRef.current = { osc, osc2, gain };
        setSoundOn(true);
      } catch {
        setSoundOn(false);
      }
    } else {
      try {
        oscRef.current?.osc?.stop();
        oscRef.current?.osc2?.stop();
      } catch {}
      oscRef.current = null;
      setSoundOn(false);
    }
  };

  useEffect(() => {
    return () => {
      try {
        oscRef.current?.osc?.stop();
        oscRef.current?.osc2?.stop();
      } catch {}
    };
  }, []);

  // Keyboard shortcuts matching incredible-space.com (+, -, Space, Escape)
  useEffect(() => {
    const onKey = (e) => {
      if (e.target?.closest?.("input, textarea")) return;
      if (e.key === " ") {
        e.preventDefault();
        setPlaying((p) => !p);
      } else if (e.key === "+" || e.key === "=") {
        setZoom((z) => Math.min(1.85, Number((z + 0.12).toFixed(2))));
      } else if (e.key === "-") {
        setZoom((z) => Math.max(0.65, Number((z - 0.12).toFixed(2))));
      } else if (e.key === "Escape") {
        setNotesOpen(false);
        setHelpOpen(false);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const toggleFullscreen = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen?.().then(() => setIsFullscreen(true)).catch(() => {});
    } else {
      document.exitFullscreen?.().then(() => setIsFullscreen(false)).catch(() => {});
    }
  };

  const activeStageIdx = Math.min(
    door.stages.length - 1,
    Math.floor(progress * door.stages.length)
  );
  const currentStage = door.stages[activeStageIdx] || door.stages[0];
  const currentLighting = LIGHTING_ORDER[lightingIdx];
  const activeProject =
    roomProjects.find((p) => p.id === selectedProjId) || roomProjects[0] || PROJECTS[0];
  const activeRole =
    TARGET_ROLES.find((r) => r.id === selectedRoleId) || TARGET_ROLES[0];

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 1800);
  };

  return (
    <div className="room-viewport">
      {/* Live 3D Architectural Canvas */}
      <SpatialWorldCanvas
        mode={door.mode}
        tone={door.tone}
        progress={progress}
        playing={playing}
        speed={SPEEDS[speedIdx]}
        zoom={zoom}
        lighting={currentLighting.id}
        onZoomChange={setZoom}
      />

      <div className="room-vignette" aria-hidden="true" />

      {/* Top HUD Header */}
      <header className="room-header">
        <button
          type="button"
          onClick={() => onNavigateDoor(null)}
          className="room-brand"
          title="Return to Seven-Door Colonnade"
        >
          <PenroseSeal className="seal" />
          <span className="room-brand-name">Rutvi Gautami</span>
        </button>

        <nav className="flex items-center gap-3 sm:gap-5" aria-label="Experience controls">
          <button
            type="button"
            onClick={() => onNavigateDoor(prevDoor.id)}
            className="hidden md:inline-block font-ui-caps text-[10px] text-[#a3a79f] hover:text-[#d5b579] cursor-pointer transition"
          >
            ← {prevDoor.episode}
          </button>
          <button
            type="button"
            onClick={() => onNavigateDoor(nextDoor.id)}
            className="hidden md:inline-block font-ui-caps text-[10px] text-[#a3a79f] hover:text-[#d5b579] cursor-pointer transition"
          >
            {nextDoor.episode} →
          </button>
          <button
            type="button"
            onClick={() => setLightingIdx((i) => (i + 1) % LIGHTING_ORDER.length)}
            className="icon-action"
            title={`Atmosphere: ${currentLighting.label}`}
          >
            <Sun className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={toggleSound}
            className="icon-action"
            title={soundOn ? "Mute ambient tone" : "Play ambient tone"}
          >
            {soundOn ? <Volume2 className="w-4 h-4 text-[#d5b579]" /> : <VolumeX className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={toggleFullscreen}
            className="icon-action hidden sm:grid"
            title="Toggle fullscreen"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
          <button
            type="button"
            onClick={() => setHelpOpen(true)}
            className="icon-action"
            title="Controls & Shortcuts"
          >
            <HelpCircle className="w-4 h-4" />
          </button>
        </nav>
      </header>

      {/* Center Architectural Intro */}
      <div className="room-intro">
        <div className="font-ui-caps text-[10px] text-[#c7a96b] mb-1">
          {door.episode} · {door.shortTitle}
        </div>
        <h1>{door.title}</h1>
        <p>{door.subtitle}</p>
        <span className="rule" />
      </div>

      {/* Bottom-Left Navigation: Browse Archive + Home */}
      <nav className="space-nav" aria-label="Space navigation">
        <button type="button" onClick={onOpenArchive} className="nav-pill-btn">
          <Layers className="w-3.5 h-3.5" />
          <span>Browse</span>
        </button>
        <button
          type="button"
          onClick={() => onNavigateDoor(null)}
          className="nav-pill-btn nav-pill-icon"
          title="Return to Colonnade Home"
        >
          <Home className="w-3.5 h-3.5" />
        </button>
        <div className="space-index hidden sm:flex">
          <span>
            {String(doorIndex + 1).padStart(2, "0")} / 07
          </span>
          <small>Archive Space</small>
        </div>
      </nav>

      {/* Bottom Observatory Controls Dock (#scene-dock) */}
      <section className="scene-dock" aria-label="Observatory controls">
        {/* Stage Indicator */}
        <div className="min-w-0">
          <span className="stage-status">Perpetual Mechanism</span>
          <div className="stage-heading">
            <span className="number">{currentStage.roman}</span>
            <span className="stage">{currentStage.label}</span>
          </div>
          <p className="stage-desc" title={currentStage.desc}>
            {currentStage.desc}
          </p>
        </div>

        {/* Metamorphosis Slider */}
        <div>
          <div className="metamorphosis-head">
            <label htmlFor="metamorphosis-slider">Metamorphosis</label>
            <output>{(progress * 100).toFixed(1)}%</output>
          </div>
          <input
            id="metamorphosis-slider"
            type="range"
            min="0"
            max="1000"
            value={Math.round(progress * 1000)}
            onChange={(e) => {
              setPlaying(false);
              setProgress(Number(e.target.value) / 1000);
            }}
            style={{ "--fill": `${(progress * 100).toFixed(1)}%` }}
            className="progress-range"
          />
        </div>

        {/* Transport & Speed */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="dock-btn"
            title={playing ? "Pause (Space)" : "Play (Space)"}
          >
            {playing ? <Pause className="w-3.5 h-3.5" /> : <Play className="w-3.5 h-3.5" />}
          </button>
          <button
            type="button"
            onClick={() => setSpeedIdx((s) => (s + 1) % SPEEDS.length)}
            className="dock-btn font-code text-[10px]"
            title="Mechanism speed"
          >
            {SPEEDS[speedIdx]}×
          </button>
        </div>

        {/* Zoom Tools */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setZoom((z) => Math.max(0.65, Number((z - 0.14).toFixed(2))))}
            className="dock-btn"
            title="Zoom out (-)"
          >
            <Minus className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setZoom((z) => Math.min(1.85, Number((z + 0.14).toFixed(2))))}
            className="dock-btn"
            title="Zoom in (+)"
          >
            <Plus className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Field Notes Entry (Opens full engineered project/role/resume dossier) */}
        <button type="button" onClick={() => setNotesOpen(true)} className="notes-trigger">
          <FileText className="w-3.5 h-3.5 text-[#d5b579]" />
          <span>Field Notes</span>
          <span className="notes-dot" aria-hidden="true" />
        </button>
      </section>

      {/* Field Notes Dossier Modal (Full Real Engineering Case Studies, Roles, Resume, Contact) */}
      <AnimatePresence>
        {notesOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="museum-backdrop"
            onClick={() => setNotesOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.98 }}
              transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
              className="museum-dialog overflow-y-auto"
              role="dialog"
              aria-label="Field Notes"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setNotesOpen(false)}
                className="museum-close"
                aria-label="Close field notes"
              >
                <X className="w-4 h-4" />
              </button>

              <div className="font-ui-caps text-[10px] text-[#c7a96b]">
                Field Notes · Door {door.episode}
              </div>
              <h2 className="font-serif-editorial text-3xl text-[#e9e4d7] mt-1">
                {door.title}
              </h2>
              <p className="font-serif-editorial italic text-base text-[#a3a79f] mt-1">
                “{door.poeticLines.join(" ")}”
              </p>
              <div className="h-px w-full bg-[rgba(216,202,163,0.18)] my-5" />

              {/* ROOMS I–IV: REAL PROJECTS & ARCHITECTURE */}
              {["systems", "intelligence", "polar", "evidence"].includes(door.id) && (
                <div className="space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {roomProjects.map((p) => (
                      <button
                        key={p.id}
                        type="button"
                        onClick={() => setSelectedProjId(p.id)}
                        className={`px-3.5 py-1.5 text-xs font-ui-caps border cursor-pointer transition ${
                          activeProject.id === p.id
                            ? "border-[#d5b579] bg-[#d5b579]/15 text-[#f4e4c1]"
                            : "border-[rgba(216,202,163,0.2)] text-[#a3a79f] hover:text-[#e9e4d7]"
                        }`}
                      >
                        {p.code} · {p.shortName}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <span className="font-code text-[11px] text-[#c7a96b] uppercase">
                          {activeProject.badge}
                        </span>
                        <h3 className="font-serif-editorial text-2xl text-[#e9e4d7] mt-0.5">
                          {activeProject.title}
                        </h3>
                      </div>
                    </div>

                    <p className="font-sans text-sm text-[#dcd7ca] leading-relaxed">
                      {activeProject.summary}
                    </p>

                    <div className="p-3.5 border border-[rgba(216,202,163,0.18)] bg-[#0b1012]">
                      <div className="font-ui-caps text-[10px] text-[#c7a96b] mb-1">
                        System Architecture
                      </div>
                      <code className="font-code text-xs text-[#e9e4d7] leading-relaxed block">
                        {activeProject.architecture}
                      </code>
                    </div>

                    <ul className="space-y-2 text-sm font-sans text-[#d5d0c3]">
                      {activeProject.highlights.map((h, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span className="font-code text-[#c7a96b] text-xs mt-1">—</span>
                          <span>{h}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {activeProject.stack.map((tech) => (
                        <span
                          key={tech}
                          className="font-code text-[11px] px-2.5 py-1 border border-[rgba(216,202,163,0.18)] text-[#c7c2b6]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3 pt-2">
                      {activeProject.liveUrl && (
                        <a
                          href={activeProject.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 border border-[#d5b579] bg-[#d5b579]/15 text-[#f4e4c1] text-xs font-ui-caps hover:bg-[#d5b579]/25 transition"
                        >
                          Live App <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                      {activeProject.repoUrl && (
                        <a
                          href={activeProject.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 border border-[rgba(216,202,163,0.28)] text-[#e9e4d7] text-xs font-ui-caps hover:border-[#d5b579] transition"
                        >
                          <Github className="w-3.5 h-3.5" /> Source Code
                        </a>
                      )}
                      {activeProject.externalUrl && (
                        <a
                          href={activeProject.externalUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="inline-flex items-center gap-2 px-4 py-2 border border-[#d5b579] bg-[#d5b579]/15 text-[#f4e4c1] text-xs font-ui-caps hover:bg-[#d5b579]/25 transition"
                        >
                          Open Suite <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}

              {/* DOOR V: FIVE ENGINEERING ROLES */}
              {door.id === "roles" && (
                <div className="space-y-5">
                  <div className="flex flex-wrap gap-2">
                    {TARGET_ROLES.map((r) => (
                      <button
                        key={r.id}
                        type="button"
                        onClick={() => setSelectedRoleId(r.id)}
                        className={`px-3 py-1.5 text-xs font-ui-caps border cursor-pointer transition ${
                          activeRole.id === r.id
                            ? "border-[#d5b579] bg-[#d5b579]/15 text-[#f4e4c1]"
                            : "border-[rgba(216,202,163,0.2)] text-[#a3a79f] hover:text-[#e9e4d7]"
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="font-code text-[11px] text-[#c7a96b] uppercase">
                      {activeRole.code}
                    </div>
                    <h3 className="font-serif-editorial text-2xl text-[#e9e4d7]">
                      {activeRole.headline}
                    </h3>
                    <p className="font-sans text-sm text-[#dcd7ca] leading-relaxed">
                      {activeRole.pitch}
                    </p>
                    <ul className="space-y-2 text-sm font-sans text-[#d5d0c3]">
                      {activeRole.proofPoints.map((pt, i) => (
                        <li key={i} className="flex gap-2.5">
                          <span className="font-code text-[#c7a96b] text-xs mt-1">—</span>
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5">
                      {activeRole.tools.map((t) => (
                        <span
                          key={t}
                          className="font-code text-[11px] px-2.5 py-1 border border-[rgba(216,202,163,0.18)] text-[#c7c2b6]"
                        >
                          {t}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setNotesOpen(false);
                        onNavigateDoor(activeRole.targetDoor);
                      }}
                      className="inline-flex items-center gap-2 px-4 py-2 border border-[#d5b579] bg-[#d5b579]/15 text-[#f4e4c1] text-xs font-ui-caps cursor-pointer hover:bg-[#d5b579]/25 transition"
                    >
                      Step Into Matching Room →
                    </button>
                  </div>
                </div>
              )}

              {/* DOOR VI: CHRONICLE, EDUCATION & SKILLS */}
              {door.id === "chronicle" && (
                <div className="grid md:grid-cols-2 gap-6 font-sans text-sm">
                  <div className="space-y-4">
                    <div className="font-ui-caps text-[10px] text-[#c7a96b]">
                      Academic &amp; Leadership Chronicle
                    </div>
                    <div className="p-4 border border-[rgba(216,202,163,0.2)] bg-[#0b1012] space-y-1">
                      <div className="font-serif-editorial text-xl text-[#e9e4d7]">
                        Darshan University, Rajkot
                      </div>
                      <div className="text-xs text-[#a3a79f]">
                        B.Tech in Computer Science &amp; Engineering (2024 – 2028)
                      </div>
                      <div className="font-code text-xs text-[#d5b579] pt-1">
                        CGPA: 8.64 / 10
                      </div>
                    </div>
                    {EXPERIENCE.map((exp, idx) => (
                      <div key={idx} className="border-l border-[#c7a96b]/40 pl-3.5 space-y-1">
                        <div className="text-sm font-medium text-[#e9e4d7]">{exp.role}</div>
                        <div className="font-code text-[11px] text-[#c7a96b]">
                          {exp.org} · {exp.duration}
                        </div>
                        <p className="text-xs text-[#c7c2b6] leading-relaxed">{exp.points[0]}</p>
                      </div>
                    ))}
                  </div>

                  <div className="space-y-4">
                    <div className="font-ui-caps text-[10px] text-[#c7a96b]">
                      Technical Matrix
                    </div>
                    {SKILLS.map((sg) => (
                      <div key={sg.group} className="space-y-2">
                        <div className="text-xs font-medium text-[#e9e4d7]">{sg.group}</div>
                        <div className="flex flex-wrap gap-1.5">
                          {sg.items.map((item) => (
                            <span
                              key={item}
                              className="font-code text-[11px] px-2.5 py-0.5 border border-[rgba(216,202,163,0.18)] text-[#c7c2b6]"
                            >
                              {item}
                            </span>
                          ))}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* DOOR VII: THRESHOLD / CONTACT */}
              {door.id === "threshold" && (
                <div className="space-y-6 font-sans">
                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 border border-[rgba(216,202,163,0.2)] bg-[#0b1012] space-y-2">
                      <div className="font-ui-caps text-[10px] text-[#c7a96b]">Direct Mail</div>
                      <div className="font-code text-sm text-[#e9e4d7]">{PROFILE.email}</div>
                      <button
                        type="button"
                        onClick={copyEmail}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#d5b579]/50 text-[#d5b579] text-xs font-ui-caps cursor-pointer"
                      >
                        {copiedEmail ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                        {copiedEmail ? "Copied" : "Copy Email"}
                      </button>
                    </div>
                    <div className="p-4 border border-[rgba(216,202,163,0.2)] bg-[#0b1012] space-y-1.5">
                      <div className="font-ui-caps text-[10px] text-[#c7a96b]">Base &amp; Line</div>
                      <div className="text-sm text-[#e9e4d7]">{PROFILE.location}</div>
                      <div className="font-code text-xs text-[#a3a79f]">{PROFILE.phone}</div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3">
                    {[
                      { label: "GitHub", href: PROFILE.github, icon: <Github className="w-3.5 h-3.5" /> },
                      { label: "LinkedIn", href: PROFILE.linkedin, icon: <Linkedin className="w-3.5 h-3.5" /> },
                      { label: "LeetCode", href: PROFILE.leetcode, icon: <Code2 className="w-3.5 h-3.5" /> },
                      { label: "Codeforces", href: PROFILE.codeforces, icon: <Code2 className="w-3.5 h-3.5" /> },
                      { label: "HackerRank", href: PROFILE.hackerrank, icon: <Gauge className="w-3.5 h-3.5" /> },
                      { label: "TechFest Drive", href: PROFILE.techfestDrive, icon: <ExternalLink className="w-3.5 h-3.5" /> }
                    ].map((l) => (
                      <a
                        key={l.label}
                        href={l.href}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 px-4 py-2 border border-[rgba(216,202,163,0.26)] text-[#e9e4d7] hover:border-[#d5b579] hover:text-[#f4e4c1] text-xs font-ui-caps transition"
                      >
                        {l.icon}
                        {l.label}
                      </a>
                    ))}
                  </div>
                </div>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Help / Controls Dialog */}
      <AnimatePresence>
        {helpOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="museum-backdrop"
            onClick={() => setHelpOpen(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              className="museum-dialog max-w-md"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                type="button"
                onClick={() => setHelpOpen(false)}
                className="museum-close"
                aria-label="Close help"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="font-ui-caps text-[10px] text-[#c7a96b]">Observatory Guide</div>
              <h3 className="font-serif-editorial text-2xl text-[#e9e4d7] mt-1 mb-4">
                Controls &amp; Shortcuts
              </h3>
              <ul className="space-y-2.5 text-xs font-sans text-[#d5d0c3]">
                <li className="flex justify-between border-b border-[rgba(216,202,163,0.12)] pb-2">
                  <span>Orbit Architecture</span>
                  <span className="font-code text-[#c7a96b]">Drag Canvas</span>
                </li>
                <li className="flex justify-between border-b border-[rgba(216,202,163,0.12)] pb-2">
                  <span>Zoom Perspective</span>
                  <span className="font-code text-[#c7a96b]">Scroll / + / −</span>
                </li>
                <li className="flex justify-between border-b border-[rgba(216,202,163,0.12)] pb-2">
                  <span>Pause / Play Mechanism</span>
                  <span className="font-code text-[#c7a96b]">Space</span>
                </li>
                <li className="flex justify-between">
                  <span>Read Case Studies &amp; Links</span>
                  <span className="font-code text-[#c7a96b]">Field Notes Button</span>
                </li>
              </ul>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
