import React, { useEffect, useRef, useState } from "react";
import Lenis from "@studio-freight/lenis";
import { AnimatePresence, motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import {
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
  Linkedin,
  Mail,
  MapPin,
  Search,
  Sparkles,
  Terminal,
  Trophy
} from "lucide-react";

import IntroPreloader from "./components/IntroPreloader";
import MagneticCursor from "./components/MagneticCursor";
import MagneticButton from "./components/MagneticButton";
import ClickShockwave from "./components/ClickShockwave";
import CommandPalette from "./components/CommandPalette";
import CyberHudOverlay from "./components/CyberHudOverlay";
import ScrambleText from "./components/ScrambleText";
import CanvasBackdrop from "./components/CanvasBackdrop";
import BackgroundOrbs from "./components/BackgroundOrbs";
import Hero3DCore from "./components/Hero3DCore";
import TechMarquee from "./components/TechMarquee";
import TiltCard from "./components/TiltCard";
import CountUp from "./components/CountUp";
import ProjectModal from "./components/ProjectModal";
import { PROFILE, PROJECTS, EXPERIENCE, SKILLS, TARGET_ROLES } from "./data/portfolioData";

const easeExpo = [0.16, 1, 0.3, 1];
const ROLES = [
  "Software Engineer (SDE)",
  "Full-Stack React & API Developer",
  "Machine Learning & AI Engineer",
  "Data & T-SQL Analyst",
  "Teaching Assistant @ Darshan Univ."
];

function MaskedReveal({ children, delay = 0 }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        initial={{ y: "110%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.3 }}
        transition={{ duration: 0.75, delay, ease: easeExpo }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}

export default function App() {
  const [filter, setFilter] = useState("All");
  const [activeRoleId, setActiveRoleId] = useState(TARGET_ROLES[0].id);
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const heroRef = useRef(null);
  const timelineRef = useRef(null);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 320 });
  const marqueeSkew = useTransform(smoothVelocity, [-1800, 1800], [-7, 7]);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroParallaxY = useTransform(heroProgress, [0, 1], [0, 75]);
  const heroCardY = useTransform(heroProgress, [0, 1], [0, -50]);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 50%"]
  });
  const timelineHeight = useSpring(timelineProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % ROLES.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true
    });

    let rafId;
    function raf(time) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
    };
  }, []);

  const categories = ["All", "Full-Stack", "AI & ML", "Creative Web"];
  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const activeRole = TARGET_ROLES.find((r) => r.id === activeRoleId) || TARGET_ROLES[0];

  const jumpToMatchingProjects = (category) => {
    setFilter(category);
    const el = document.querySelector("#projects");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-[#040713] text-slate-100 cyber-grid overflow-x-hidden">
      <IntroPreloader />
      <MagneticCursor />
      <ClickShockwave />
      <CommandPalette
        open={paletteOpen}
        onClose={setPaletteOpen}
        onSelectProject={(p) => setSelectedProject(p)}
      />

      {/* Top Scroll Laser Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-cyan-400 via-violet-500 to-pink-500 shadow-[0_0_16px_rgba(34,211,238,0.9)]"
      />

      <BackgroundOrbs />
      <CanvasBackdrop />
      <CyberHudOverlay onOpenPalette={() => setPaletteOpen(true)} />

      {/* Floating Cyber HUD Navbar */}
      <motion.header
        initial={{ y: -36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.85, delay: 1.05, ease: easeExpo }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-6xl glass-panel hud-frame rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between shadow-2xl"
      >
        <a href="#top" className="flex items-center gap-2.5 group" data-magnetic>
          <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-400 to-violet-600 flex items-center justify-center font-cyber font-bold text-slate-950 text-xs shadow-lg shadow-cyan-500/25 group-hover:rotate-12 transition-transform">
            RG
          </div>
          <span className="font-cyber font-bold text-sm sm:text-base tracking-wide text-white">
            RUTVI<span className="text-cyan-400">.DEV</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-5 text-xs font-medium text-slate-300">
          <a href="#roles" className="hover:text-cyan-300 transition"><ScrambleText text="Roles" /></a>
          <a href="#projects" className="hover:text-cyan-300 transition"><ScrambleText text="Projects" /></a>
          <a href="#experience" className="hover:text-cyan-300 transition"><ScrambleText text="Experience" /></a>
          <a href="#skills" className="hover:text-cyan-300 transition"><ScrambleText text="Skills" /></a>
          <a href="#contact" className="hover:text-cyan-300 transition"><ScrambleText text="Contact" /></a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPaletteOpen(true)}
            data-magnetic
            className="hidden sm:inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-slate-900/85 border border-slate-700/80 text-xs font-mono text-slate-300 hover:border-cyan-400/60 hover:text-cyan-300 transition cursor-pointer"
            title="Quick Jump (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-cyan-400" />
            <span>Ctrl+K</span>
          </button>
          <MagneticButton
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl bg-slate-900/80 border border-slate-700/70 text-slate-300 hover:text-white hover:border-cyan-400/50 transition"
          >
            <Github className="w-4 h-4" />
          </MagneticButton>
          <MagneticButton
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-xl bg-slate-900/80 border border-slate-700/70 text-slate-300 hover:text-white hover:border-cyan-400/50 transition"
          >
            <Linkedin className="w-4 h-4" />
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-500 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/25"
          >
            Hire / Connect
          </MagneticButton>
        </div>
      </motion.header>

      <main id="top" className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-24 space-y-24">
        {/* HERO SECTION */}
        <section ref={heroRef} className="grid lg:grid-cols-12 gap-10 items-center pt-4">
          <motion.div style={{ y: heroParallaxY }} className="lg:col-span-7 space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.05, ease: easeExpo }}
              className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-cyan-500/10 border border-cyan-400/35 text-cyan-300 text-xs font-mono shadow-[0_0_20px_rgba(34,211,238,0.12)]"
            >
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIdx}
                  initial={{ y: 10, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -10, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  {ROLES[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.06] tracking-tight text-white">
              <MaskedReveal delay={1.1}>Engineering </MaskedReveal>
              <MaskedReveal delay={1.18}>
                <span className="text-gradient">Software Systems</span>,{" "}
              </MaskedReveal>
              <MaskedReveal delay={1.26}>ML Models &amp; </MaskedReveal>
              <MaskedReveal delay={1.34}>Data Workflows.</MaskedReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.38, ease: easeExpo }}
              className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl"
            >
              I'm <strong className="text-white">Rutvi Gautami</strong> — a CSE undergraduate (
              <span className="text-cyan-300 font-semibold">8.64 CGPA</span>) and{" "}
              <span className="text-violet-300 font-semibold">Teaching Assistant</span> in T-SQL &amp; Data Structures.
              Equipped for <strong className="text-white">Software Engineering</strong>,{" "}
              <strong className="text-white">Full-Stack</strong>,{" "}
              <strong className="text-white">Machine Learning</strong>, and{" "}
              <strong className="text-white">Data / SQL Analyst</strong> roles.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.48, ease: easeExpo }}
              className="flex flex-wrap gap-3 pt-1"
            >
              <MagneticButton
                href="#roles"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-cyan-400 via-blue-500 to-violet-500 text-slate-950 font-bold text-sm shadow-lg shadow-cyan-500/25"
              >
                Explore Fit by Role <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton
                href="#projects"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel border border-slate-700 hover:border-cyan-400/60 text-white font-semibold text-sm transition"
              >
                View Builds <ArrowRight className="w-4 h-4 text-cyan-300" />
              </MagneticButton>
              <MagneticButton
                href={PROFILE.techfestDrive}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-xl glass-panel border border-slate-700 hover:border-pink-400/60 text-white font-semibold text-sm transition"
              >
                <Sparkles className="w-4 h-4 text-pink-400" /> TechFest Works
              </MagneticButton>
            </motion.div>
          </motion.div>

          {/* Interactive 3D Gyroscope + Holographic Telemetry Card */}
          <motion.div
            style={{ y: heroCardY }}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1, delay: 1.2, ease: easeExpo }}
            className="lg:col-span-5"
          >
            <TiltCard className="relative overflow-hidden holo-border hud-frame glass-panel rounded-3xl p-5 shadow-2xl animate-float-slow">
              {/* Laser Scanning Beam */}
              <div className="pointer-events-none absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-cyan-400/10 via-cyan-400/5 to-transparent animate-scan-sweep" />

              <div className="flex items-center justify-between pb-3 border-b border-slate-800/80">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-rose-500" />
                  <span className="w-2.5 h-2.5 rounded-full bg-amber-400" />
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
                </div>
                <span className="text-[11px] font-mono text-cyan-300/90 flex items-center gap-1.5">
                  <Terminal className="w-3.5 h-3.5 text-cyan-400" /> dual_gyro_core.js
                </span>
              </div>

              <div className="relative py-2 flex items-center justify-center">
                <div className="absolute w-[238px] h-[238px] rounded-full border border-dashed border-cyan-500/20 animate-spin-slow pointer-events-none" />
                <div className="absolute w-[198px] h-[198px] rounded-full border border-dotted border-pink-500/20 animate-spin-reverse pointer-events-none" />
                <Hero3DCore />
              </div>

              <div className="rounded-2xl bg-slate-950/80 border border-slate-800/80 p-3.5 text-xs font-mono text-slate-300 space-y-1">
                <div><span className="text-cyan-400">const</span> engineer = <span className="text-pink-400">"Rutvi Gautami"</span>;</div>
                <div><span className="text-cyan-400">const</span> roles = [<span className="text-emerald-300">"SWE"</span>, <span className="text-emerald-300">"ML"</span>, <span className="text-emerald-300">"Data Analyst"</span>];</div>
                <div><span className="text-cyan-400">const</span> wins = [<span className="text-amber-300">"HackerRank #1"</span>, <span className="text-amber-300">"SIH 2026"</span>, <span className="text-amber-300">"TechFest CA"</span>];</div>
              </div>

              <div className="mt-4 flex flex-wrap gap-2">
                <a
                  href={PROFILE.leetcode}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-amber-500/10 border border-amber-500/30 text-amber-300 hover:bg-amber-500/20 transition"
                >
                  LeetCode ↗
                </a>
                <a
                  href={PROFILE.codeforces}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/30 text-blue-300 hover:bg-blue-500/20 transition"
                >
                  Codeforces ↗
                </a>
                <a
                  href={PROFILE.hackerrank}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[11px] font-mono px-2.5 py-1 rounded-lg bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-500/20 transition"
                >
                  HackerRank ↗
                </a>
              </div>
            </TiltCard>
          </motion.div>
        </section>

        {/* TECH MARQUEE WITH SCROLL-VELOCITY SKEW */}
        <motion.section style={{ skewX: marqueeSkew }} className="space-y-3">
          <div className="text-center text-[11px] font-cyber uppercase tracking-[0.28em] text-cyan-400/75">
            <ScrambleText text="Production Stack & Analytical Frameworks" triggerOnMount />
          </div>
          <TechMarquee />
        </motion.section>

        {/* ANIMATED COUNT-UP STATS STRIP */}
        <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            { label: "B.Tech CSE CGPA", target: 8.64, decimals: 2, suffix: " / 10", accent: "text-cyan-400" },
            { label: "Teaching Assistant", target: 12, decimals: 0, suffix: " Months", accent: "text-violet-400" },
            { label: "SVM Model Accuracy", target: 91.34, decimals: 2, suffix: "%", accent: "text-pink-400" },
            { label: "Major Engineering Builds", target: 6, decimals: 0, suffix: "+ Apps", accent: "text-emerald-400" }
          ].map((st, idx) => (
            <motion.div
              key={st.label}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: idx * 0.08, ease: easeExpo }}
              className="glass-panel hud-frame rounded-2xl p-5 text-center border border-slate-800/80 hover:border-cyan-500/40 transition"
            >
              <div className={`text-2xl sm:text-3xl font-cyber font-bold ${st.accent}`}>
                <CountUp target={st.target} decimals={st.decimals} suffix={st.suffix} />
              </div>
              <div className="text-xs text-slate-400 mt-1.5 font-medium">{st.label}</div>
            </motion.div>
          ))}
        </section>

        {/* INTERACTIVE ROLE READINESS MATRIX (SWE / ML / DATA ANALYST / FULL-STACK / BACKEND) */}
        <section id="roles" className="space-y-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <span className="text-xs font-cyber uppercase tracking-[0.2em] text-cyan-400 flex items-center gap-2">
                <Compass className="w-4 h-4" /> SYS.01 // Versatile Hiring Tracks
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
                <MaskedReveal>Roles I Can Step Into Immediately</MaskedReveal>
              </h2>
              <p className="text-sm text-slate-400 mt-1 max-w-2xl">
                Select any target role to inspect how my real builds, academic TA experience, and stack align with it.
              </p>
            </div>
          </div>

          {/* Role Switcher Tabs with Spring Indicator */}
          <div className="flex flex-wrap gap-2 glass-panel p-2 rounded-2xl">
            {TARGET_ROLES.map((role) => {
              const selected = role.id === activeRoleId;
              return (
                <button
                  key={role.id}
                  onClick={() => setActiveRoleId(role.id)}
                  className={`relative px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    selected ? "text-slate-950" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="activeRoleTab"
                      transition={{ type: "spring", stiffness: 350, damping: 28 }}
                      className={`absolute inset-0 rounded-xl bg-gradient-to-r ${role.accent} shadow-lg`}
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
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.985 }}
              transition={{ duration: 0.35, ease: easeExpo }}
              className={`holo-border hud-frame glass-panel rounded-3xl p-6 sm:p-8 border ${activeRole.borderAccent} grid lg:grid-cols-12 gap-8 items-start`}
            >
              <div className="lg:col-span-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-[11px] font-cyber tracking-widest px-3 py-1 rounded-full bg-slate-950/85 border border-slate-700/80 text-cyan-300">
                  {activeRole.code}
                </div>
                <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug">
                  {activeRole.headline}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {activeRole.pitch}
                </p>

                <div className="pt-2 flex flex-wrap gap-2">
                  {activeRole.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs font-mono px-3 py-1.5 rounded-xl bg-slate-950/80 border border-slate-800 text-cyan-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => jumpToMatchingProjects(activeRole.matchingCategory)}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-cyan-400/40 text-cyan-300 text-xs font-mono font-bold transition cursor-pointer"
                  >
                    Inspect {activeRole.matchingCategory} Projects <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-slate-950/75 border border-slate-800/90 p-5 space-y-3.5">
                <div className="text-xs font-cyber uppercase tracking-widest text-slate-400">
                  Verified Proof &amp; Metrics
                </div>
                <ul className="space-y-3">
                  {activeRole.proofPoints.map((pt, i) => (
                    <motion.li
                      key={pt}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0 mt-1" />
                      <span>{pt}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* PROJECTS SECTION WITH SHARED-ELEMENT FILTER TABS */}
        <section id="projects" className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <span className="text-xs font-cyber uppercase tracking-[0.2em] text-cyan-400">
                SYS.02 // Selected Engineering
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-1">
                <MaskedReveal>Featured Projects</MaskedReveal>
              </h2>
              <p className="text-sm text-slate-400 mt-1">
                Click any card for system architecture, pipeline flows, source repos, and highlights.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 glass-panel p-1.5 rounded-2xl">
              {categories.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`relative px-3.5 py-1.5 rounded-xl text-xs font-semibold transition cursor-pointer ${
                      active ? "text-slate-950" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeFilterPill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-cyan-400 to-blue-400 shadow-lg shadow-cyan-400/25"
                      />
                    )}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>

          <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <AnimatePresence mode="popLayout">
              {visibleProjects.map((proj) => (
                <motion.div
                  layout
                  key={proj.id}
                  initial={{ opacity: 0, scale: 0.92, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.9, y: -15 }}
                  transition={{ duration: 0.45, ease: easeExpo }}
                >
                  <TiltCard
                    onClick={() => setSelectedProject(proj)}
                    className={`h-full hud-frame glass-panel rounded-2xl p-6 cursor-pointer border border-slate-800/80 ${proj.borderAccent} transition flex flex-col justify-between bg-gradient-to-br ${proj.gradient}`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-mono font-semibold px-2.5 py-0.5 rounded-full bg-slate-950/75 text-cyan-300 border border-slate-700/80">
                          {proj.badge}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-slate-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-white leading-snug">{proj.title}</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{proj.subtitle}</p>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{proj.summary}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-slate-800/70">
                      {proj.stack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950/75 text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                      {proj.stack.length > 4 && (
                        <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-950/75 text-cyan-300">
                          +{proj.stack.length - 4} more
                        </span>
                      )}
                    </div>
                  </TiltCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* SCROLL-LINKED EXPERIENCE TIMELINE & EDUCATION */}
        <section id="experience" ref={timelineRef} className="grid lg:grid-cols-2 gap-10">
          <div className="space-y-5">
            <div className="flex items-center gap-2 text-cyan-400 text-xs font-cyber uppercase tracking-[0.2em]">
              <Briefcase className="w-4 h-4" /> SYS.03 // Experience &amp; Leadership
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              <MaskedReveal>Mentoring &amp; Campus Roles</MaskedReveal>
            </h2>

            <div className="relative pl-6 space-y-5">
              <div className="absolute left-2 top-2 bottom-2 w-[2px] bg-slate-800" />
              <motion.div
                style={{ scaleY: timelineHeight }}
                className="absolute left-2 top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-cyan-400 via-violet-500 to-pink-500 shadow-[0_0_12px_rgba(34,211,238,0.85)]"
              />

              {EXPERIENCE.map((item, idx) => (
                <motion.div
                  key={item.role}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: idx * 0.1, ease: easeExpo }}
                  className="relative glass-panel rounded-2xl p-5 space-y-2 border border-slate-800/80 hover:border-cyan-400/40 transition"
                >
                  <span className="absolute -left-[22px] top-6 w-3 h-3 rounded-full bg-cyan-400 ring-4 ring-[#040713]" />
                  <div className="flex justify-between items-start gap-2 flex-wrap">
                    <div>
                      <h3 className="font-bold text-white text-base">{item.role}</h3>
                      <p className="text-xs text-cyan-300">{item.org}</p>
                    </div>
                    <span className="text-xs font-mono px-2.5 py-0.5 rounded-full bg-slate-900 text-slate-300 border border-slate-700">
                      {item.duration}
                    </span>
                  </div>
                  <p className="text-sm text-slate-300 leading-relaxed">{item.points[0]}</p>
                </motion.div>
              ))}
            </div>
          </div>

          <motion.div
            initial={{ opacity: 0, x: 24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: easeExpo }}
            className="space-y-4"
          >
            <div className="flex items-center gap-2 text-violet-400 text-xs font-cyber uppercase tracking-[0.2em]">
              <GraduationCap className="w-4 h-4" /> Education &amp; Wins
            </div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white">
              <MaskedReveal>Academic Background</MaskedReveal>
            </h2>
            <div className="space-y-3">
              <div className="glass-panel hud-frame rounded-2xl p-5 flex justify-between items-center gap-4 hover:border-emerald-400/40 transition">
                <div>
                  <h3 className="font-bold text-white">Darshan University</h3>
                  <p className="text-xs text-slate-400">B.Tech in Computer Science &amp; Engineering (2024 – 2028)</p>
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 whitespace-nowrap">
                  8.64 CGPA
                </span>
              </div>
              <div className="glass-panel rounded-2xl p-4 flex justify-between items-center gap-4">
                <div>
                  <h3 className="font-semibold text-white text-sm">Gangotri International School, Gondal</h3>
                  <p className="text-xs text-slate-400">Class 12 CBSE (Science — PCM)</p>
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-slate-900 text-cyan-300 border border-slate-700">
                  76%
                </span>
              </div>
              <div className="glass-panel rounded-2xl p-4 flex justify-between items-center gap-4">
                <div>
                  <h3 className="font-semibold text-white text-sm">Auro English School, Gondal</h3>
                  <p className="text-xs text-slate-400">Class 10 CBSE</p>
                </div>
                <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-slate-900 text-cyan-300 border border-slate-700">
                  86%
                </span>
              </div>

              <div className="glass-panel rounded-2xl p-5 border border-amber-500/25 bg-gradient-to-r from-amber-500/10 to-transparent space-y-2">
                <div className="flex items-center gap-2 text-amber-300 font-bold text-sm">
                  <Trophy className="w-4 h-4" /> Competitive Coding &amp; Hackathons
                </div>
                <p className="text-sm text-slate-300">
                  <strong>1st Position</strong> in a competitive HackerRank coding contest • Smart India Hackathon (SIH) 2026 • CodeVita &amp; Logic Nova participant.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="space-y-6">
          <div>
            <span className="text-xs font-cyber uppercase tracking-[0.2em] text-pink-400 flex items-center gap-1.5">
              <Code2 className="w-4 h-4" /> SYS.04 // Technical Arsenal
            </span>
            <h2 className="text-3xl font-bold text-white mt-1">
              <MaskedReveal>Stack &amp; Fundamentals</MaskedReveal>
            </h2>
          </div>

          <div className="grid sm:grid-cols-2 gap-5">
            {SKILLS.map((group, idx) => (
              <motion.div
                key={group.group}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: easeExpo }}
                className="glass-panel hud-frame rounded-2xl p-5 space-y-3 hover:border-cyan-500/35 transition"
              >
                <h3 className="text-sm font-cyber font-bold uppercase tracking-wider text-cyan-300">
                  {group.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2, scale: 1.05 }}
                      className="text-xs px-3 py-1.5 rounded-xl bg-slate-950/75 border border-slate-800 text-slate-200 hover:border-cyan-400/50 transition"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONTACT FOOTER */}
        <section id="contact">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: easeExpo }}
            className="holo-border hud-frame glass-panel rounded-3xl p-8 sm:p-10 bg-gradient-to-br from-cyan-500/10 via-slate-900/70 to-violet-500/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div className="space-y-2 max-w-xl">
              <span className="text-xs font-cyber uppercase tracking-[0.2em] text-cyan-300">
                SYS.05 // Establish Uplink
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white">
                Open for SWE, Full-Stack, ML &amp; Data Analyst Internships
              </h2>
              <p className="text-sm text-slate-300 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-cyan-400" /> {PROFILE.location} • {PROFILE.phone}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-cyan-400 text-slate-950 font-bold text-sm cursor-pointer"
              >
                {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedEmail ? "Email Copied!" : PROFILE.email}
              </MagneticButton>
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl glass-panel border border-slate-700 text-white font-semibold text-sm hover:border-cyan-400/60 transition"
              >
                <Mail className="w-4 h-4" /> Send Mail
              </MagneticButton>
              <MagneticButton
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-4 py-3 rounded-xl glass-panel border border-slate-700 text-white font-semibold text-sm hover:border-cyan-400/60 transition"
              >
                LinkedIn <ExternalLink className="w-4 h-4" />
              </MagneticButton>
            </div>
          </motion.div>
        </section>
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
