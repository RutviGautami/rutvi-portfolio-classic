import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import {
  ArrowDown,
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
  LayoutGrid,
  Linkedin,
  List,
  Mail,
  MapPin,
  Search,
  SlidersHorizontal,
  Sparkles,
  Trophy
} from "lucide-react";

import IntroPreloader from "./components/IntroPreloader";
import MagneticCursor from "./components/MagneticCursor";
import MagneticButton from "./components/MagneticButton";
import ClickShockwave from "./components/ClickShockwave";
import CommandPalette from "./components/CommandPalette";
import ScrollSnapRail from "./components/ScrollSnapRail";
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
const HERO_SUBROLES = [
  "Software Engineer",
  "Full-Stack Developer",
  "ML & AI Engineer",
  "Data & SQL Analyst"
];

function MaskedReveal({ children, delay = 0 }) {
  return (
    <span className="inline-block overflow-hidden align-bottom">
      <motion.span
        initial={{ y: "115%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.8, delay, ease: easeExpo }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}

function SpotlightCard({ children, className = "", gradient = "", onClick, dataCursor }) {
  const ref = useRef(null);
  const [coords, setCoords] = useState({ x: 0, y: 0, active: false });

  const handleMove = (e) => {
    if (!ref.current) return;
    const rect = ref.current.getBoundingClientRect();
    setCoords({ x: e.clientX - rect.left, y: e.clientY - rect.top, active: true });
  };

  return (
    <TiltCard
      onClick={onClick}
      dataCursor={dataCursor}
      className={`relative overflow-hidden velvet-panel bg-gradient-to-br ${gradient} ${className}`}
    >
      <div
        ref={ref}
        onMouseMove={handleMove}
        onMouseLeave={() => setCoords((c) => ({ ...c, active: false }))}
        className="relative h-full flex flex-col justify-between"
      >
        <div
          className="pointer-events-none absolute -inset-px transition-opacity duration-300"
          style={{
            opacity: coords.active ? 1 : 0,
            background: `radial-gradient(340px circle at ${coords.x}px ${coords.y}px, rgba(255, 92, 168, 0.2), rgba(255, 143, 92, 0.1) 42%, transparent 72%)`
          }}
        />
        <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
      </div>
    </TiltCard>
  );
}

function RotatingStamp() {
  return (
    <div className="relative w-24 h-24 hidden lg:flex items-center justify-center select-none shrink-0">
      <svg viewBox="0 0 120 120" className="w-24 h-24 animate-spin-badge">
        <defs>
          <path
            id="stampCircle"
            d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
          />
        </defs>
        <text className="fill-[#ffb3d9] text-[10.5px] uppercase tracking-[0.22em] font-semibold">
          <textPath href="#stampCircle" startOffset="0%">
            RUTVI GAUTAMI • SOFTWARE &amp; AI •{" "}
          </textPath>
        </text>
      </svg>
      <Sparkles className="w-5 h-5 text-[#ff8f5c] absolute" />
    </div>
  );
}

export default function App() {
  const [filter, setFilter] = useState("All");
  const [projectView, setProjectView] = useState("index"); // "index" (Blaise Posmyouck hover list) | "snap" | "grid"
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [activeRoleId, setActiveRoleId] = useState(TARGET_ROLES[0].id);
  const [selectedProject, setSelectedProject] = useState(null);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [roleIdx, setRoleIdx] = useState(0);
  const [paletteOpen, setPaletteOpen] = useState(false);

  const heroRef = useRef(null);
  const timelineRef = useRef(null);
  const snapTrackRef = useRef(null);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 28, restDelta: 0.001 });
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 42, stiffness: 300 });
  const marqueeSkew = useTransform(smoothVelocity, [-1800, 1800], [-7, 7]);

  const scrollRibbonLeft = useTransform(scrollYProgress, [0, 1], ["0%", "-28%"]);
  const scrollRibbonRight = useTransform(scrollYProgress, [0, 1], ["-28%", "0%"]);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroTitleY = useTransform(heroProgress, [0, 1], [0, 65]);
  const heroCoreY = useTransform(heroProgress, [0, 1], [0, -55]);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 50%"]
  });
  const timelineHeight = useSpring(timelineProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % HERO_SUBROLES.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  const categories = ["All", "Full-Stack", "Data Analytics", "AI & ML", "Creative Web"];
  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);

  const activePreview = visibleProjects[Math.min(hoveredIdx, visibleProjects.length - 1)] || visibleProjects[0];
  const activeRole = TARGET_ROLES.find((r) => r.id === activeRoleId) || TARGET_ROLES[0];

  const handleFilterChange = (cat) => {
    setFilter(cat);
    setHoveredIdx(0);
  };

  const jumpToMatchingProjects = (category) => {
    setFilter(category);
    setHoveredIdx(0);
    const el = document.querySelector("#projects");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const scrollSnapHorizontal = (dir) => {
    if (!snapTrackRef.current) return;
    snapTrackRef.current.scrollBy({
      left: dir * 390,
      behavior: "smooth"
    });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="relative min-h-screen bg-[#0d0418] text-[#fff6fb] overflow-x-hidden">
      <IntroPreloader />
      <MagneticCursor />
      <ClickShockwave />
      <ScrollSnapRail />
      <CommandPalette
        open={paletteOpen}
        onClose={setPaletteOpen}
        onSelectProject={(p) => setSelectedProject(p)}
      />

      {/* Top Prismatic Scroll Progress Line */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-[#ff4da6] via-[#ff8f5c] via-[#facc15] to-[#c084fc] shadow-[0_0_16px_rgba(255,77,166,0.8)]"
      />

      <BackgroundOrbs />
      <CanvasBackdrop />

      {/* Minimalist French Editorial Floating Top Bar */}
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.05, ease: easeExpo }}
        className="fixed top-5 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-6xl velvet-panel rounded-full px-5 py-2.5 flex items-center justify-between shadow-2xl"
      >
        <a href="#top" className="flex items-center gap-2.5 group" data-magnetic>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ff4da6] via-[#ff8f5c] to-[#c084fc] flex items-center justify-center font-display font-bold text-white text-xs shadow-lg shadow-pink-500/30 group-hover:rotate-12 transition-transform">
            RG
          </div>
          <span className="font-display font-bold text-sm sm:text-base tracking-tight text-white">
            Rutvi <span className="font-editorial italic font-semibold text-rose-gold">Gautami</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold tracking-wide text-pink-100/80">
          <a href="#roles" className="hover:text-[#ff78bc] transition"><ScrambleText text="Career Tracks" /></a>
          <a href="#projects" className="hover:text-[#ff78bc] transition"><ScrambleText text="Index" /></a>
          <a href="#experience" className="hover:text-[#ff78bc] transition"><ScrambleText text="Journey" /></a>
          <a href="#skills" className="hover:text-[#ff78bc] transition"><ScrambleText text="Craft" /></a>
          <a href="#contact" className="hover:text-[#ff78bc] transition"><ScrambleText text="Connect" /></a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPaletteOpen(true)}
            data-magnetic
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-pink-400/25 text-xs text-pink-100 hover:border-[#ff5ca8] hover:text-white transition cursor-pointer"
            title="Quick Jump (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-[#ff5ca8]" />
            <span>Quick Jump</span>
          </button>
          <MagneticButton
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full bg-white/5 border border-pink-400/20 text-pink-100 hover:text-white hover:border-[#ff5ca8] transition"
          >
            <Github className="w-4 h-4" />
          </MagneticButton>
          <MagneticButton
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full bg-white/5 border border-pink-400/20 text-pink-100 hover:text-white hover:border-[#ff5ca8] transition"
          >
            <Linkedin className="w-4 h-4" />
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#ff4da6] via-[#ff7b5c] to-[#c084fc] text-white font-bold text-xs shadow-lg shadow-pink-500/25"
          >
            Let's Talk
          </MagneticButton>
        </div>
      </motion.header>

      <main className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 lg:pr-16">
        {/* CHAPTER 01: ASYMMETRIC EDITORIAL HERO (Blaise Posmyouck Inspired Split) */}
        <section
          id="top"
          ref={heroRef}
          className="snap-chapter relative min-h-screen flex flex-col justify-center pt-28 pb-10"
        >
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <motion.div style={{ y: heroTitleY }} className="lg:col-span-7 space-y-6">
              <div className="flex flex-wrap items-center gap-3 text-xs tracking-widest uppercase">
                <span className="font-mono text-pink-200/75">01 // Portfolio · B.Tech CSE '28</span>
                <span className="text-pink-400/40">•</span>
                <span className="inline-flex items-center gap-2 text-[#ff8fc7] font-semibold">
                  <span className="w-2 h-2 rounded-full bg-[#ff4da6] animate-pulse" />
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={roleIdx}
                      initial={{ y: 8, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={{ y: -8, opacity: 0 }}
                      transition={{ duration: 0.35 }}
                    >
                      {HERO_SUBROLES[roleIdx]}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </div>

              <h1 className="text-4xl sm:text-6xl lg:text-[4.15rem] font-display font-bold leading-[1.03] tracking-tight text-white">
                <MaskedReveal delay={1.12}>Designing </MaskedReveal>
                <MaskedReveal delay={1.2}>
                  <span className="font-editorial italic font-bold text-gradient pr-1">
                    Expressive
                  </span>{" "}
                </MaskedReveal>
                <MaskedReveal delay={1.26}>Web Craft, </MaskedReveal>
                <br className="hidden sm:block" />
                <MaskedReveal delay={1.34}>ML Models &amp; Scalable Code.</MaskedReveal>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.9, delay: 1.42, ease: easeExpo }}
                className="text-pink-100/85 text-base sm:text-lg leading-relaxed max-w-xl"
              >
                I'm <strong className="text-white">Rutvi Gautami</strong> — Computer Science undergraduate at
                Darshan University (<span className="text-[#ff78bc] font-bold">8.64 CGPA</span>) and Teaching Assistant for T-SQL &amp; Data Structures. Available for{" "}
                <span className="text-[#ff9c70] font-semibold">Software Engineering</span>,{" "}
                <span className="text-[#e879f9] font-semibold">ML/AI</span>,{" "}
                <span className="text-[#5eead4] font-semibold">Data Analytics</span> &amp;{" "}
                <span className="text-white font-semibold">Full-Stack</span> roles.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 1.5, ease: easeExpo }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <MagneticButton
                  href="#projects"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-gradient-to-r from-[#ff4da6] via-[#ff7b5c] to-[#c084fc] text-white font-bold text-sm shadow-xl shadow-pink-500/25"
                >
                  Explore Index <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
                <MagneticButton
                  href="#roles"
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full velvet-panel border border-pink-400/35 hover:border-[#ff5ca8] text-white font-semibold text-sm transition"
                >
                  Career Tracks <ArrowRight className="w-4 h-4 text-[#ff78bc]" />
                </MagneticButton>
                <MagneticButton
                  href={PROFILE.techfestDrive}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full velvet-panel border border-purple-400/35 hover:border-[#ff8f5c] text-white font-semibold text-sm transition"
                >
                  <Sparkles className="w-4 h-4 text-[#ff8f5c]" /> TechFest Works
                </MagneticButton>
              </motion.div>

              <div className="pt-2 flex flex-wrap items-center gap-4 border-t border-pink-300/15 text-xs text-pink-200/80">
                <span>Profiles:</span>
                <a href={PROFILE.leetcode} target="_blank" rel="noreferrer" className="hover:text-[#ff78bc] transition">LeetCode ↗</a>
                <a href={PROFILE.codeforces} target="_blank" rel="noreferrer" className="hover:text-[#ff78bc] transition">Codeforces ↗</a>
                <a href={PROFILE.hackerrank} target="_blank" rel="noreferrer" className="hover:text-[#ff78bc] transition">HackerRank #1 ↗</a>
              </div>
            </motion.div>

            {/* Right Asymmetric Spatial Sculpture Stage */}
            <motion.div
              style={{ y: heroCoreY }}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 1.15, delay: 1.15, ease: easeExpo }}
              className="lg:col-span-5 flex flex-col items-center justify-center relative"
            >
              <div className="relative flex flex-col items-center">
                <div className="animate-float-slow">
                  <Hero3DCore />
                </div>
                <div className="flex items-center gap-4 -mt-2">
                  <RotatingStamp />
                  <div className="velvet-panel rounded-2xl px-4 py-2.5 border border-pink-300/20 text-left text-xs space-y-0.5">
                    <div className="font-semibold text-white">SIH 2026 • TechFest CA</div>
                    <div className="text-pink-200/75">8+ Live Web, AI &amp; Data Systems</div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>

          <motion.a
            href="#kinetic-statement"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.8, y: [0, 6, 0] }}
            transition={{ opacity: { delay: 1.7 }, y: { duration: 2.2, repeat: Infinity } }}
            className="mt-8 self-center inline-flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.28em] text-pink-200/70 hover:text-[#ff78bc] transition"
          >
            <span>Scroll to Snap</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.a>
        </section>

        {/* CHAPTER 02: KINETIC OVERVIEW & COUNTERS */}
        <section
          id="kinetic-statement"
          className="snap-chapter min-h-screen flex flex-col justify-center py-20 space-y-14"
        >
          <div className="-mx-4 sm:-mx-6 overflow-hidden py-4 space-y-2 select-none">
            <motion.div
              style={{ x: scrollRibbonLeft }}
              className="whitespace-nowrap font-display font-extrabold text-4xl sm:text-6xl uppercase tracking-tight stroke-text-faint"
            >
              SOFTWARE ENGINEER · FULL-STACK SYSTEMS · ML &amp; AI ARCHITECT · DATA ANALYST · SOFTWARE ENGINEER · FULL-STACK SYSTEMS ·
            </motion.div>
            <motion.div
              style={{ x: scrollRibbonRight }}
              className="whitespace-nowrap font-editorial italic font-bold text-4xl sm:text-6xl tracking-wide text-gradient opacity-80"
            >
              Full-Stack Craft · Teaching Assistant · 91.34% SVM Accuracy · SIH 2026 · ASP.NET Core &amp; React · FastAPI &amp; SQL ·
            </motion.div>
          </div>

          <motion.div style={{ skewX: marqueeSkew }} className="space-y-3">
            <div className="text-center text-xs uppercase tracking-[0.3em] text-[#ff8f5c] font-semibold">
              <ScrambleText text="Production Stack & Creative Toolkit" triggerOnMount />
            </div>
            <TechMarquee />
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "B.Tech CSE CGPA", target: 8.64, decimals: 2, suffix: " / 10", accent: "text-rose-gold" },
              { label: "Teaching Assistant", target: 12, decimals: 0, suffix: " Months", accent: "text-[#e879f9]" },
              { label: "SVM Model Accuracy", target: 91.34, decimals: 2, suffix: "%", accent: "text-[#5eead4]" },
              { label: "Major Systems Built", target: 8, decimals: 0, suffix: "+ Apps", accent: "text-[#ff9c70]" }
            ].map((st, idx) => (
              <motion.div
                key={st.label}
                initial={{ opacity: 0, y: 24, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                whileHover={{ y: -5, scale: 1.03 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: idx * 0.08, ease: easeExpo }}
                className="prism-border velvet-panel rounded-3xl p-6 text-center shadow-xl"
              >
                <div className={`text-3xl sm:text-4xl font-display font-bold ${st.accent}`}>
                  <CountUp target={st.target} decimals={st.decimals} suffix={st.suffix} />
                </div>
                <div className="text-xs text-pink-100/75 mt-1.5 font-medium">{st.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CHAPTER 03: CAREER TRACKS */}
        <section id="roles" className="snap-chapter min-h-screen flex flex-col justify-center py-20 space-y-8">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.28em] text-[#ff78bc] flex items-center gap-2 font-bold">
              <Compass className="w-4 h-4" /> Confident Versatility
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
              <MaskedReveal>Roles I Step Into </MaskedReveal>
              <MaskedReveal delay={0.08}>
                <span className="font-editorial italic font-bold text-gradient">With Authority</span>
              </MaskedReveal>
            </h2>
            <p className="text-sm sm:text-base text-pink-100/75 max-w-2xl">
              My skills span algorithms, full-stack web architecture, ML modeling, and SQL data analysis. Choose any role below to inspect my real proof points.
            </p>
          </div>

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
                      layoutId="activeRolePill"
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
              initial={{ opacity: 0, y: 20, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.985 }}
              transition={{ duration: 0.4, ease: easeExpo }}
              className="prism-border velvet-panel rounded-3xl p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-start shadow-2xl"
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="inline-block text-xs uppercase tracking-[0.24em] px-3 py-1 rounded-full bg-[#ff4da6]/15 text-[#ffb3d9] border border-[#ff4da6]/30 font-semibold">
                  {activeRole.code}
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white leading-snug">
                  {activeRole.headline}
                </h3>
                <p className="text-pink-50/85 text-sm sm:text-base leading-relaxed">
                  {activeRole.pitch}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {activeRole.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/5 border border-pink-300/20 text-pink-100"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <MagneticButton
                    onClick={() => jumpToMatchingProjects(activeRole.matchingCategory)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full velvet-panel border border-[#ff5ca8]/45 text-white text-xs font-bold transition cursor-pointer"
                  >
                    Inspect {activeRole.matchingCategory} Work <ArrowRight className="w-3.5 h-3.5 text-[#ff8f5c]" />
                  </MagneticButton>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#160828]/80 border border-pink-400/20 p-6 space-y-4">
                <div className="text-xs uppercase tracking-[0.22em] text-[#ff8f5c] font-bold">
                  Verified Proof &amp; Metrics
                </div>
                <ul className="space-y-3.5">
                  {activeRole.proofPoints.map((pt, i) => (
                    <motion.li
                      key={pt}
                      initial={{ opacity: 0, x: 12 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-3 text-sm text-pink-50/90 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#ff5ca8] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* CHAPTER 04: SELECTED CREATIONS (BLAISE POSMYOUCK INDEX HOVER + SNAP DECK + GRID) */}
        <section id="projects" className="snap-chapter min-h-screen flex flex-col justify-center py-20 space-y-7">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.28em] text-[#ff78bc] font-bold">
                Curated Index &amp; Preview
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
                <MaskedReveal>Selected </MaskedReveal>
                <MaskedReveal delay={0.08}>
                  <span className="font-editorial italic font-bold text-gradient">Works</span>
                </MaskedReveal>
              </h2>
              <p className="text-sm text-pink-100/70">
                Hover rows to preview live architecture, or switch between Index, Snap Deck, and Grid views.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-1.5 velvet-panel p-1.5 rounded-full">
                {categories.map((cat) => {
                  const active = filter === cat;
                  return (
                    <button
                      key={cat}
                      onClick={() => handleFilterChange(cat)}
                      className={`relative px-3.5 py-1.5 rounded-full text-xs font-bold transition cursor-pointer ${
                        active ? "text-[#140520]" : "text-pink-100 hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="activeFilterPill"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff8f5c] shadow-lg"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 velvet-panel p-1 rounded-full">
                <button
                  onClick={() => setProjectView("index")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    projectView === "index"
                      ? "bg-pink-500/25 text-white border border-pink-400/40"
                      : "text-pink-200/70 hover:text-white"
                  }`}
                  title="Editorial Hover Index"
                >
                  <List className="w-3.5 h-3.5" /> Index
                </button>
                <button
                  onClick={() => setProjectView("snap")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    projectView === "snap"
                      ? "bg-pink-500/25 text-white border border-pink-400/40"
                      : "text-pink-200/70 hover:text-white"
                  }`}
                  title="Horizontal Scroll Snap Deck"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" /> Snap
                </button>
                <button
                  onClick={() => setProjectView("grid")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                    projectView === "grid"
                      ? "bg-pink-500/25 text-white border border-pink-400/40"
                      : "text-pink-200/70 hover:text-white"
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-3.5 h-3.5" /> Grid
                </button>
              </div>
            </div>
          </div>

          {projectView === "index" && activePreview && (
            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Left Numbered Hairline Project List */}
              <div className="lg:col-span-7 divide-y divide-pink-300/15 border-y border-pink-300/15">
                {visibleProjects.map((proj, idx) => {
                  const isActive = proj.id === activePreview.id;
                  return (
                    <motion.div
                      key={proj.id}
                      onMouseEnter={() => setHoveredIdx(idx)}
                      onClick={() => setSelectedProject(proj)}
                      data-cursor="Open ✦"
                      className={`group flex items-center justify-between gap-4 py-4 px-3 rounded-xl cursor-pointer transition-colors ${
                        isActive ? "bg-pink-500/10" : "hover:bg-white/[0.03]"
                      }`}
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span
                          className={`text-xs font-mono font-bold transition ${
                            isActive ? "text-[#ff5ca8]" : "text-pink-200/45"
                          }`}
                        >
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <motion.div
                          animate={{ x: isActive ? 8 : 0 }}
                          transition={{ type: "spring", stiffness: 320, damping: 24 }}
                          className="min-w-0"
                        >
                          <h3 className="font-display font-bold text-base sm:text-lg text-white truncate">
                            {proj.title}
                          </h3>
                          <p className="text-xs text-pink-200/70 truncate">
                            {proj.category} · {proj.subtitle}
                          </p>
                        </motion.div>
                      </div>

                      <div className="flex items-center gap-3 shrink-0">
                        <span className="hidden sm:inline-block text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 border border-pink-300/20 text-pink-100">
                          {proj.badge}
                        </span>
                        <ArrowUpRight
                          className={`w-4 h-4 transition-transform ${
                            isActive
                              ? "text-[#ff8f5c] translate-x-0.5 -translate-y-0.5"
                              : "text-pink-200/50"
                          }`}
                        />
                      </div>
                    </motion.div>
                  );
                })}
              </div>

              {/* Right Sticky Animated Case-Study Preview */}
              <div className="lg:col-span-5 lg:sticky lg:top-28">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePreview.id}
                    initial={{ opacity: 0, y: 16, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.98 }}
                    transition={{ duration: 0.35, ease: easeExpo }}
                    className={`prism-border velvet-panel rounded-3xl p-6 sm:p-7 space-y-5 bg-gradient-to-br ${activePreview.gradient} shadow-2xl`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#1a082f]/80 text-[#ffb3d9] border border-[#ff5ca8]/35">
                        {activePreview.badge}
                      </span>
                      <span className="text-xs font-mono text-pink-200/70">{activePreview.category}</span>
                    </div>

                    <div>
                      <h3 className="text-xl font-display font-bold text-white leading-snug">
                        {activePreview.title}
                      </h3>
                      <p className="text-sm text-pink-50/85 mt-2 leading-relaxed">
                        {activePreview.summary}
                      </p>
                    </div>

                    <div className="rounded-2xl bg-[#140724]/80 border border-pink-400/20 p-3.5 space-y-1.5">
                      <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#ff8f5c]">
                        <Layers className="w-3.5 h-3.5" /> Architecture Flow
                      </div>
                      <p className="text-xs font-mono text-pink-100/85 leading-relaxed">
                        {activePreview.architecture}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {activePreview.stack.slice(0, 5).map((t) => (
                        <span
                          key={t}
                          className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-pink-100"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5 pt-1">
                      <MagneticButton
                        onClick={() => setSelectedProject(activePreview)}
                        className="px-4 py-2 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff8f5c] text-white font-bold text-xs cursor-pointer"
                      >
                        Full Details <ArrowUpRight className="w-3.5 h-3.5" />
                      </MagneticButton>
                      {activePreview.liveUrl && (
                        <MagneticButton
                          href={activePreview.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 rounded-full velvet-panel border border-pink-400/35 text-white font-semibold text-xs"
                        >
                          Live Demo <ExternalLink className="w-3.5 h-3.5 text-[#ff8f5c]" />
                        </MagneticButton>
                      )}
                      {activePreview.repoUrl && (
                        <MagneticButton
                          href={activePreview.repoUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 rounded-full velvet-panel border border-white/15 text-pink-100 font-semibold text-xs"
                        >
                          <Github className="w-3.5 h-3.5" /> Source
                        </MagneticButton>
                      )}
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          )}

          {projectView === "snap" && (
            <div className="space-y-4">
              <div className="flex items-center justify-between text-xs text-pink-200/75">
                <span>Showing {visibleProjects.length} projects • Horizontal Snap Track</span>
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => scrollSnapHorizontal(-1)}
                    className="p-2 rounded-full velvet-panel border border-pink-400/30 hover:border-[#ff5ca8] text-white transition cursor-pointer"
                    title="Snap Left"
                  >
                    <ArrowLeft className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => scrollSnapHorizontal(1)}
                    className="p-2 rounded-full velvet-panel border border-pink-400/30 hover:border-[#ff5ca8] text-white transition cursor-pointer"
                    title="Snap Right"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div
                ref={snapTrackRef}
                className="snap-x-track flex gap-6 overflow-x-auto pb-4"
              >
                {visibleProjects.map((proj, idx) => (
                  <motion.div
                    key={proj.id}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.45, delay: Math.min(idx * 0.06, 0.25), ease: easeExpo }}
                    className="snap-x-item shrink-0 w-[86vw] sm:w-[375px]"
                  >
                    <SpotlightCard
                      onClick={() => setSelectedProject(proj)}
                      dataCursor="Inspect ✦"
                      gradient={proj.gradient}
                      className={`h-full min-h-[340px] rounded-3xl p-6 cursor-pointer border border-pink-300/20 ${proj.borderAccent} transition shadow-xl`}
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#1a082f]/80 text-[#ffb3d9] border border-[#ff5ca8]/35">
                            {proj.badge}
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-pink-200/75" />
                        </div>
                        <div>
                          <h3 className="text-lg font-display font-bold text-white leading-snug">{proj.title}</h3>
                          <p className="text-xs text-pink-200/75 mt-0.5">{proj.subtitle}</p>
                        </div>
                        <p className="text-sm text-pink-50/85 leading-relaxed">{proj.summary}</p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-pink-300/15">
                        {proj.stack.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-pink-100"
                          >
                            {t}
                          </span>
                        ))}
                        {proj.stack.length > 4 && (
                          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#ff4da6]/15 text-[#ffb3d9]">
                            +{proj.stack.length - 4} more
                          </span>
                        )}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {projectView === "grid" && (
            <motion.div layout className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              <AnimatePresence mode="popLayout">
                {visibleProjects.map((proj) => (
                  <motion.div
                    layout
                    key={proj.id}
                    initial={{ opacity: 0, scale: 0.92, y: 24 }}
                    animate={{ opacity: 1, scale: 1, y: 0 }}
                    exit={{ opacity: 0, scale: 0.9, y: -15 }}
                    transition={{ duration: 0.45, ease: easeExpo }}
                  >
                    <SpotlightCard
                      onClick={() => setSelectedProject(proj)}
                      dataCursor="Inspect ✦"
                      gradient={proj.gradient}
                      className={`h-full rounded-3xl p-6 cursor-pointer border border-pink-300/20 ${proj.borderAccent} transition shadow-xl`}
                    >
                      <div className="space-y-3.5">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[11px] font-semibold px-3 py-1 rounded-full bg-[#1a082f]/80 text-[#ffb3d9] border border-[#ff5ca8]/35">
                            {proj.badge}
                          </span>
                          <ArrowUpRight className="w-4 h-4 text-pink-200/75" />
                        </div>
                        <div>
                          <h3 className="text-lg font-display font-bold text-white leading-snug">{proj.title}</h3>
                          <p className="text-xs text-pink-200/75 mt-0.5">{proj.subtitle}</p>
                        </div>
                        <p className="text-sm text-pink-50/85 leading-relaxed">{proj.summary}</p>
                      </div>

                      <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-pink-300/15">
                        {proj.stack.slice(0, 4).map((t) => (
                          <span
                            key={t}
                            className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 border border-white/10 text-pink-100"
                          >
                            {t}
                          </span>
                        ))}
                        {proj.stack.length > 4 && (
                          <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#ff4da6]/15 text-[#ffb3d9]">
                            +{proj.stack.length - 4} more
                          </span>
                        )}
                      </div>
                    </SpotlightCard>
                  </motion.div>
                ))}
              </AnimatePresence>
            </motion.div>
          )}
        </section>

        {/* CHAPTER 05: JOURNEY & ACADEMIC CHRONICLE */}
        <section
          id="experience"
          ref={timelineRef}
          className="snap-chapter min-h-screen flex flex-col justify-center py-20"
        >
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <div className="flex items-center gap-2 text-[#ff78bc] text-xs uppercase tracking-[0.26em] font-bold">
                <Briefcase className="w-4 h-4" /> Experience &amp; Leadership
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
                <MaskedReveal>Teaching &amp; </MaskedReveal>
                <MaskedReveal delay={0.08}>
                  <span className="font-editorial italic font-bold text-rose-gold">Voice in Tech</span>
                </MaskedReveal>
              </h2>

              <div className="relative pl-6 space-y-5">
                <div className="absolute left-2 top-2 bottom-2 w-[2px] bg-pink-300/15" />
                <motion.div
                  style={{ scaleY: timelineHeight }}
                  className="absolute left-2 top-2 bottom-2 w-[2px] origin-top bg-gradient-to-b from-[#ff4da6] via-[#ff8f5c] to-[#c084fc] shadow-[0_0_12px_rgba(255,77,166,0.75)]"
                />

                {EXPERIENCE.map((item, idx) => (
                  <motion.div
                    key={item.role}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    whileHover={{ x: 4 }}
                    viewport={{ once: true, amount: 0.3 }}
                    transition={{ duration: 0.65, delay: idx * 0.1, ease: easeExpo }}
                    className="relative velvet-panel rounded-2xl p-5 space-y-2 border border-pink-300/20 hover:border-[#ff5ca8]/55 transition"
                  >
                    <span className="absolute -left-[22px] top-6 w-3 h-3 rounded-full bg-[#ff4da6] ring-4 ring-[#0d0418]" />
                    <div className="flex justify-between items-start gap-2 flex-wrap">
                      <div>
                        <h3 className="font-display font-bold text-white text-base">{item.role}</h3>
                        <p className="text-xs text-[#ffb3d9] font-medium">{item.org}</p>
                      </div>
                      <span className="text-xs px-3 py-0.5 rounded-full bg-white/5 text-pink-100 border border-pink-300/20">
                        {item.duration}
                      </span>
                    </div>
                    <p className="text-sm text-pink-50/85 leading-relaxed">{item.points[0]}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.8, ease: easeExpo }}
              className="space-y-5"
            >
              <div className="flex items-center gap-2 text-[#e879f9] text-xs uppercase tracking-[0.26em] font-bold">
                <GraduationCap className="w-4 h-4" /> Academic Chronicle
              </div>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
                <MaskedReveal>Education &amp; </MaskedReveal>
                <MaskedReveal delay={0.08}>
                  <span className="font-editorial italic font-bold text-gradient">Wins</span>
                </MaskedReveal>
              </h2>
              <div className="space-y-3.5">
                <div className="velvet-panel rounded-2xl p-5 flex justify-between items-center gap-4 border border-pink-300/20 hover:border-[#5eead4]/55 transition">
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
                    <Trophy className="w-4 h-4" /> Competitive Coding &amp; Hackathons
                  </div>
                  <p className="text-sm text-pink-50/90 leading-relaxed">
                    <strong>1st Position</strong> in a competitive HackerRank coding contest • Smart India Hackathon (SIH) 2026 • CodeVita &amp; Logic Nova participant.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* CHAPTER 06: TECHNICAL CRAFT */}
        <section id="skills" className="snap-chapter min-h-screen flex flex-col justify-center py-20 space-y-7">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-[0.28em] text-[#ff78bc] flex items-center gap-2 font-bold">
              <Code2 className="w-4 h-4" /> Technical Arsenal
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
              <MaskedReveal>Stack &amp; </MaskedReveal>
              <MaskedReveal delay={0.08}>
                <span className="font-editorial italic font-bold text-gradient">Foundations</span>
              </MaskedReveal>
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
                className="velvet-panel rounded-3xl p-6 space-y-3.5 border border-pink-300/20 hover:border-[#ff5ca8]/50 transition"
              >
                <h3 className="text-xs uppercase tracking-[0.22em] font-bold text-[#ff8f5c]">
                  {group.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -3, scale: 1.06 }}
                      className="text-xs font-medium px-3.5 py-1.5 rounded-full bg-white/5 border border-pink-300/20 text-pink-50 hover:border-[#ff5ca8] hover:bg-[#ff4da6]/15 transition cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CHAPTER 07: CONTACT STAGE */}
        <section id="contact" className="snap-chapter min-h-[85vh] flex flex-col justify-center py-16">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: easeExpo }}
            className="prism-border velvet-panel rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8 shadow-2xl"
          >
            <div className="space-y-3 max-w-xl">
              <span className="text-xs uppercase tracking-[0.28em] text-[#ffb3d9] font-bold">
                Start a Conversation
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white leading-tight">
                Ready for{" "}
                <span className="font-editorial italic font-bold text-gradient">
                  Software, Full-Stack, ML &amp; Data
                </span>{" "}
                Teams That Ship
              </h2>
              <p className="text-sm text-pink-100/80 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#ff5ca8]" /> {PROFILE.location} • {PROFILE.phone}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full bg-gradient-to-r from-[#ff4da6] via-[#ff7b5c] to-[#c084fc] text-white font-bold text-sm cursor-pointer shadow-xl shadow-pink-500/25"
              >
                {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedEmail ? "Email Copied!" : PROFILE.email}
              </MagneticButton>
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full velvet-panel border border-pink-300/30 text-white font-semibold text-sm hover:border-[#ff5ca8] transition"
              >
                <Mail className="w-4 h-4 text-[#ff8f5c]" /> Send Mail
              </MagneticButton>
              <MagneticButton
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3.5 rounded-full velvet-panel border border-pink-300/30 text-white font-semibold text-sm hover:border-[#ff5ca8] transition"
              >
                LinkedIn <ExternalLink className="w-4 h-4 text-[#ff8f5c]" />
              </MagneticButton>
            </div>
          </motion.div>
        </section>
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
