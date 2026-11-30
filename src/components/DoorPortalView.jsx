import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Code2,
  Compass,
  Copy,
  ExternalLink,
  Github,
  GraduationCap,
  Layers,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
  Trophy
} from "lucide-react";

import MagneticButton from "./MagneticButton";
import TiltCard from "./TiltCard";
import { DOORS, EXPERIENCE, PROFILE, PROJECTS, SKILLS, TARGET_ROLES } from "../data/portfolioData";

const easeExpo = [0.16, 1, 0.3, 1];

const DOOR_CATEGORY_MAP = {
  systems: "Full-Stack",
  intelligence: "AI & ML",
  evidence: "Data Analytics",
  kinetic: "Creative Web"
};

const ROLE_TO_DOOR = {
  "Full-Stack": "systems",
  "AI & ML": "intelligence",
  "Data Analytics": "evidence"
};

export default function DoorPortalView({
  doorId,
  onNavigateDoor,
  onSelectProject
}) {
  const doorIndex = Math.max(0, DOORS.findIndex((d) => d.id === doorId));
  const door = DOORS[doorIndex] || DOORS[0];
  const prevDoor = DOORS[(doorIndex - 1 + DOORS.length) % DOORS.length];
  const nextDoor = DOORS[(doorIndex + 1) % DOORS.length];

  const [activeRoleId, setActiveRoleId] = useState(TARGET_ROLES[0].id);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeRole = TARGET_ROLES.find((r) => r.id === activeRoleId) || TARGET_ROLES[0];
  const roomCategory = DOOR_CATEGORY_MAP[door.id];
  const roomProjects = roomCategory
    ? PROJECTS.filter((p) => p.category === roomCategory)
    : [];

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <motion.section
      key={door.id}
      initial={{ opacity: 0, scale: 0.96, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 1.03, y: -16 }}
      transition={{ duration: 0.55, ease: easeExpo }}
      className="relative min-h-screen pt-28 pb-20 space-y-12"
    >
      {/* Room-Specific Volumetric Atmosphere Glow */}
      <div
        className="pointer-events-none fixed inset-x-0 top-16 mx-auto w-[72vw] max-w-[780px] h-[420px] rounded-full blur-[130px] opacity-60 z-0"
        style={{ background: `radial-gradient(circle, ${door.aura}, transparent 72%)` }}
      />

      {/* Room Navigation Header */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-4 border-b border-pink-300/15 pb-6">
        <MagneticButton
          onClick={() => onNavigateDoor(null)}
          className="px-4 py-2 rounded-full velvet-panel border border-pink-400/30 text-xs font-semibold text-white cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5 text-[#ff8f5c]" /> Return to Atrium (00)
        </MagneticButton>

        <div className="flex items-center gap-2">
          <button
            onClick={() => onNavigateDoor(prevDoor.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full velvet-panel border border-white/15 hover:border-[#ff5ca8]/50 text-xs text-pink-100 transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" /> {prevDoor.num}
          </button>
          <span className="text-xs font-mono text-pink-200/75 px-2">
            DOOR {door.num} / 07
          </span>
          <button
            onClick={() => onNavigateDoor(nextDoor.id)}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full velvet-panel border border-white/15 hover:border-[#ff5ca8]/50 text-xs text-pink-100 transition cursor-pointer"
          >
            {nextDoor.num} <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Room Title Stage */}
      <header className="relative z-10 max-w-4xl space-y-4">
        <div className="inline-flex items-center gap-2.5 px-3.5 py-1 rounded-full velvet-panel border border-pink-400/30 text-xs uppercase tracking-[0.26em] text-[#ffb3d9] font-semibold">
          <span>Door {door.num}</span>
          <span className="opacity-45">•</span>
          <span>Dimension of {door.dimension}</span>
        </div>

        <h1 className="text-4xl sm:text-6xl font-display font-bold text-white leading-[1.04] tracking-tight">
          {door.name}{" "}
          <span className="block font-editorial italic font-semibold text-gradient text-3xl sm:text-5xl mt-1">
            {door.subtitle}
          </span>
        </h1>

        <p className="text-pink-100/80 text-base sm:text-lg max-w-2xl leading-relaxed">
          {door.summary}
        </p>
      </header>

      {/* ROOM 01: HALL OF ROLES */}
      {door.id === "roles" && (
        <div className="relative z-10 space-y-8">
          <div className="flex flex-wrap gap-2 velvet-panel p-2 rounded-full w-fit max-w-full">
            {TARGET_ROLES.map((role) => {
              const selected = role.id === activeRoleId;
              return (
                <button
                  key={role.id}
                  onClick={() => setActiveRoleId(role.id)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition cursor-pointer ${
                    selected ? "text-[#140520]" : "text-pink-100/85 hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="roomRolePill"
                      transition={{ type: "spring", stiffness: 360, damping: 26 }}
                      className={`absolute inset-0 rounded-full bg-gradient-to-r ${role.accent} shadow-lg`}
                    />
                  )}
                  <span className="relative z-10">{role.label}</span>
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35, ease: easeExpo }}
              className="prism-border velvet-panel rounded-3xl p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-start"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="text-xs uppercase tracking-[0.24em] text-[#ffb3d9] font-semibold">
                  {activeRole.code}
                </div>
                <h2 className="text-2xl sm:text-3xl font-display font-bold text-white leading-snug">
                  {activeRole.headline}
                </h2>
                <p className="text-pink-50/85 text-sm sm:text-base leading-relaxed">
                  {activeRole.pitch}
                </p>

                <div className="flex flex-wrap gap-2">
                  {activeRole.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/5 border border-pink-300/20 text-pink-100"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <MagneticButton
                  onClick={() => onNavigateDoor(ROLE_TO_DOOR[activeRole.matchingCategory] || "systems")}
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff8f5c] text-white text-xs font-bold cursor-pointer"
                >
                  Enter {activeRole.matchingCategory} Room <ArrowRight className="w-3.5 h-3.5" />
                </MagneticButton>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#160828]/80 border border-pink-400/20 p-6 space-y-4">
                <div className="text-xs uppercase tracking-[0.22em] text-[#ff8f5c] font-bold">
                  Verified Proof &amp; Metrics
                </div>
                <ul className="space-y-3.5">
                  {activeRole.proofPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-pink-50/90 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#ff5ca8] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      )}

      {/* ROOMS 02, 03, 04, 05: PROJECT ARCHIVE ROOMS */}
      {roomProjects.length > 0 && (
        <div className="relative z-10 grid md:grid-cols-2 gap-7">
          {roomProjects.map((proj, idx) => (
            <motion.div
              key={proj.id}
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: easeExpo }}
            >
              <TiltCard
                dataCursor="Inspect ✦"
                className={`h-full prism-border velvet-panel rounded-3xl p-7 bg-gradient-to-br ${proj.gradient} flex flex-col justify-between gap-6`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#1a082f]/80 text-[#ffb3d9] border border-[#ff5ca8]/35">
                      {proj.badge}
                    </span>
                    <span className="text-xs font-mono text-pink-200/70">#{String(idx + 1).padStart(2, "0")}</span>
                  </div>

                  <div>
                    <h2 className="text-2xl font-display font-bold text-white leading-snug">
                      {proj.title}
                    </h2>
                    <p className="text-xs text-pink-200/75 mt-1">{proj.subtitle}</p>
                  </div>

                  <p className="text-sm text-pink-50/90 leading-relaxed">{proj.summary}</p>

                  <div className="rounded-2xl bg-[#140724]/80 border border-pink-400/20 p-4 space-y-1.5">
                    <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#ff8f5c]">
                      <Layers className="w-3.5 h-3.5" /> Architecture Flow
                    </div>
                    <p className="text-xs font-mono text-pink-100/85 leading-relaxed">
                      {proj.architecture}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {proj.highlights.map((h, i) => (
                      <li key={i} className="flex items-start gap-2.5 text-xs sm:text-sm text-pink-100/90">
                        <CheckCircle2 className="w-4 h-4 text-[#ff5ca8] shrink-0 mt-0.5" />
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-4 pt-4 border-t border-pink-300/15">
                  <div className="flex flex-wrap gap-1.5">
                    {proj.stack.map((t) => (
                      <span
                        key={t}
                        className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-pink-100"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-2.5">
                    <MagneticButton
                      onClick={() => onSelectProject(proj)}
                      className="px-4 py-2 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff8f5c] text-white font-bold text-xs cursor-pointer"
                    >
                      Expand Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                    </MagneticButton>
                    {proj.liveUrl && (
                      <MagneticButton
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-full velvet-panel border border-pink-400/35 text-white font-semibold text-xs"
                      >
                        Live App <ExternalLink className="w-3.5 h-3.5 text-[#ff8f5c]" />
                      </MagneticButton>
                    )}
                    {proj.repoUrl && (
                      <MagneticButton
                        href={proj.repoUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-full velvet-panel border border-white/15 text-pink-100 font-semibold text-xs"
                      >
                        <Github className="w-3.5 h-3.5" /> GitHub
                      </MagneticButton>
                    )}
                    {proj.externalUrl && (
                      <MagneticButton
                        href={proj.externalUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="px-4 py-2 rounded-full velvet-panel border border-pink-400/35 text-white font-semibold text-xs"
                      >
                        Drive Showcase <ExternalLink className="w-3.5 h-3.5 text-[#ff8f5c]" />
                      </MagneticButton>
                    )}
                  </div>
                </div>
              </TiltCard>
            </motion.div>
          ))}
        </div>
      )}

      {/* ROOM 06: CHRONICLE TOWER (EXPERIENCE, EDUCATION & TECHNICAL ARSENAL) */}
      {door.id === "chronicle" && (
        <div className="relative z-10 space-y-12">
          <div className="grid lg:grid-cols-2 gap-10">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#ff78bc] text-xs uppercase tracking-[0.24em] font-bold">
                <Briefcase className="w-4 h-4" /> Experience &amp; Teaching
              </div>
              {EXPERIENCE.map((item) => (
                <div
                  key={item.role}
                  className="velvet-panel rounded-2xl p-5 space-y-2 border border-pink-300/20"
                >
                  <div className="flex justify-between items-start gap-2 flex-wrap">
                    <div>
                      <h3 className="font-display font-bold text-white text-base">{item.role}</h3>
                      <p className="text-xs text-[#ffb3d9]">{item.org}</p>
                    </div>
                    <span className="text-xs px-3 py-0.5 rounded-full bg-white/5 text-pink-100 border border-pink-300/20">
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-sm text-pink-50/85 leading-relaxed">{item.points[0]}</p>
                </div>
              ))}
            </div>

            <div className="space-y-4">
              <div className="flex items-center gap-2 text-[#e879f9] text-xs uppercase tracking-[0.24em] font-bold">
                <GraduationCap className="w-4 h-4" /> Education &amp; Competitions
              </div>
              <div className="velvet-panel rounded-2xl p-5 flex justify-between items-center gap-4 border border-pink-300/20">
                <div>
                  <h3 className="font-display font-bold text-white">Darshan University</h3>
                  <p className="text-xs text-pink-200/75">B.Tech in Computer Science &amp; Engineering (2024 – 2028)</p>
                </div>
                <span className="text-xs font-bold px-3.5 py-1 rounded-full bg-[#5eead4]/15 text-[#99f6e4] border border-[#5eead4]/35 whitespace-nowrap">
                  8.64 CGPA
                </span>
              </div>
              <div className="velvet-panel rounded-2xl p-4 flex justify-between items-center gap-4 border border-pink-300/15">
                <div>
                  <h3 className="font-semibold text-white text-sm">Gangotri International School, Gondal</h3>
                  <p className="text-xs text-pink-200/70">Class 12 CBSE (Science — PCM)</p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 text-pink-100 border border-pink-300/20">
                  76%
                </span>
              </div>
              <div className="velvet-panel rounded-2xl p-4 flex justify-between items-center gap-4 border border-pink-300/15">
                <div>
                  <h3 className="font-semibold text-white text-sm">Auro English School, Gondal</h3>
                  <p className="text-xs text-pink-200/70">Class 10 CBSE</p>
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-white/5 text-pink-100 border border-pink-300/20">
                  86%
                </span>
              </div>
              <div className="prism-border velvet-panel rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#ff8f5c] font-bold text-sm">
                  <Trophy className="w-4 h-4" /> Milestones
                </div>
                <p className="text-sm text-pink-50/90 leading-relaxed">
                  <strong>1st Position</strong> in a competitive HackerRank coding contest • Smart India Hackathon (SIH) 2026 • CodeVita &amp; Logic Nova participant.
                </p>
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <div className="flex items-center gap-2 text-[#ff8f5c] text-xs uppercase tracking-[0.24em] font-bold">
              <Code2 className="w-4 h-4" /> Complete Technical Stack
            </div>
            <div className="grid sm:grid-cols-2 gap-5">
              {SKILLS.map((group) => (
                <div
                  key={group.group}
                  className="velvet-panel rounded-3xl p-6 space-y-3 border border-pink-300/20"
                >
                  <h3 className="text-xs uppercase tracking-[0.22em] font-bold text-[#ff8f5c]">
                    {group.group}
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {group.items.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/5 border border-pink-300/20 text-pink-50"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ROOM 07: THE THRESHOLD (CONNECT & PROFILES) */}
      {door.id === "connect" && (
        <div className="relative z-10 grid lg:grid-cols-12 gap-8 items-stretch">
          <div className="lg:col-span-7 prism-border velvet-panel rounded-3xl p-8 space-y-6 flex flex-col justify-between">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-[#ffb3d9] font-bold">
                <Sparkles className="w-4 h-4" /> Open to Remote &amp; On-Site Internships
              </div>
              <h2 className="text-2xl sm:text-3xl font-display font-bold text-white">
                Let's build clean software, models, or analytics systems together.
              </h2>
              <p className="text-sm text-pink-100/80 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#ff5ca8]" /> {PROFILE.location} • {PROFILE.phone}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton
                onClick={copyEmail}
                className="px-5 py-3.5 rounded-full bg-gradient-to-r from-[#ff4da6] via-[#ff7b5c] to-[#c084fc] text-white font-bold text-sm cursor-pointer"
              >
                {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedEmail ? "Email Copied!" : PROFILE.email}
              </MagneticButton>
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                className="px-5 py-3.5 rounded-full velvet-panel border border-pink-300/30 text-white font-semibold text-sm"
              >
                <Mail className="w-4 h-4 text-[#ff8f5c]" /> Direct Mail
              </MagneticButton>
            </div>
          </div>

          <div className="lg:col-span-5 velvet-panel rounded-3xl p-7 border border-pink-300/20 space-y-4">
            <div className="text-xs uppercase tracking-[0.22em] text-[#ff8f5c] font-bold">
              External Links &amp; Profiles
            </div>
            <div className="space-y-2.5">
              {[
                { label: "GitHub (Profile & 23+ Repositories)", href: PROFILE.github },
                { label: "LinkedIn", href: PROFILE.linkedin },
                { label: "LeetCode", href: PROFILE.leetcode },
                { label: "Codeforces", href: PROFILE.codeforces },
                { label: "HackerRank (#1 Contest Winner)", href: PROFILE.hackerrank },
                { label: "TechFest Web Creations (Drive)", href: PROFILE.techfestDrive }
              ].map((lnk) => (
                <a
                  key={lnk.label}
                  href={lnk.href}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-between px-4 py-3 rounded-2xl bg-white/5 hover:bg-[#ff4da6]/15 border border-pink-300/15 hover:border-[#ff5ca8]/50 text-sm text-pink-50 transition"
                >
                  <span>{lnk.label}</span>
                  <ExternalLink className="w-4 h-4 text-[#ff8f5c]" />
                </a>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Room Footer Quick Jump Strip */}
      <div className="relative z-10 pt-8 border-t border-pink-300/15 flex flex-wrap items-center justify-between gap-4">
        <MagneticButton
          onClick={() => onNavigateDoor(prevDoor.id)}
          className="px-5 py-2.5 rounded-full velvet-panel border border-pink-300/25 text-xs font-semibold text-white cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" /> {prevDoor.num} · {prevDoor.name}
        </MagneticButton>
        <MagneticButton
          onClick={() => onNavigateDoor(nextDoor.id)}
          className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff8f5c] text-white text-xs font-bold cursor-pointer"
        >
          Next Door: {nextDoor.num} · {nextDoor.name} <ArrowRight className="w-3.5 h-3.5" />
        </MagneticButton>
      </div>
    </motion.section>
  );
}
