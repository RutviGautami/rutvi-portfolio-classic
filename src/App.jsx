import React, { useEffect, useRef, useState } from "react";
import Lenis from "@studio-freight/lenis";
import { AnimatePresence, motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import {
  ArrowDown,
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
  Trophy
} from "lucide-react";

import IntroPreloader from "./components/IntroPreloader";
import MagneticCursor from "./components/MagneticCursor";
import MagneticButton from "./components/MagneticButton";
import ClickShockwave from "./components/ClickShockwave";
import CommandPalette from "./components/CommandPalette";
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
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.85, delay, ease: easeExpo }}
        className="inline-block"
      >
        {children}
      </motion.span>
    </span>
  );
}

/**
 * Interactive Exhibition Card with radial pointer spotlight lighting
 */
function SpotlightCard({ children, className = "", onClick }) {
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
      className={`relative overflow-hidden aether-panel aether-card-glow ${className}`}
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
            background: `radial-gradient(360px circle at ${coords.x}px ${coords.y}px, rgba(244, 197, 106, 0.12), rgba(167, 139, 250, 0.05) 45%, transparent 75%)`
          }}
        />
        <div className="relative z-10 h-full flex flex-col justify-between">{children}</div>
      </div>
    </TiltCard>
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
  const scaleX = useSpring(scrollYProgress, { stiffness: 110, damping: 28, restDelta: 0.001 });
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 45, stiffness: 300 });
  const marqueeSkew = useTransform(smoothVelocity, [-1800, 1800], [-6, 6]);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });
  const heroTitleY = useTransform(heroProgress, [0, 1], [0, 90]);
  const heroCoreScale = useTransform(heroProgress, [0, 1], [1, 1.18]);
  const heroCoreOpacity = useTransform(heroProgress, [0, 0.9], [1, 0.25]);

  const { scrollYProgress: timelineProgress } = useScroll({
    target: timelineRef,
    offset: ["start 80%", "end 50%"]
  });
  const timelineHeight = useSpring(timelineProgress, { stiffness: 120, damping: 24 });

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIdx((prev) => (prev + 1) % HERO_SUBROLES.length);
    }, 2500);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.25,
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
    <div className="relative min-h-screen bg-[#04040a] text-[#f4f1ea] overflow-x-hidden">
      <IntroPreloader />
      <MagneticCursor />
      <ClickShockwave />
      <CommandPalette
        open={paletteOpen}
        onClose={setPaletteOpen}
        onSelectProject={(p) => setSelectedProject(p)}
      />

      {/* Top Gilded Scroll Filament */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-50 bg-gradient-to-r from-[#f4c56a] via-[#c4b5fd] to-[#f472b6]"
      />

      <BackgroundOrbs />
      <CanvasBackdrop />

      {/* Minimalist Exhibition Floating Navbar */}
      <motion.header
        initial={{ y: -32, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.9, delay: 1.15, ease: easeExpo }}
        className="fixed top-5 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-6xl aether-panel rounded-full px-5 py-2.5 flex items-center justify-between shadow-2xl"
      >
        <a href="#top" className="flex items-center gap-2.5 group" data-magnetic>
          <div className="w-8 h-8 rounded-full bg-gradient-to-br from-[#fef3c7] via-[#f4c56a] to-[#b7791f] flex items-center justify-center font-display font-bold text-[#09080f] text-xs shadow-lg group-hover:scale-105 transition-transform">
            RG
          </div>
          <span className="font-display font-bold text-sm sm:text-base tracking-tight text-white">
            Rutvi <span className="font-editorial italic font-semibold text-[#f4c56a]">Gautami</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-xs font-medium tracking-wide text-slate-300">
          <a href="#roles" className="hover:text-[#f4c56a] transition"><ScrambleText text="Career Tracks" /></a>
          <a href="#projects" className="hover:text-[#f4c56a] transition"><ScrambleText text="Selected Works" /></a>
          <a href="#experience" className="hover:text-[#f4c56a] transition"><ScrambleText text="Journey" /></a>
          <a href="#skills" className="hover:text-[#f4c56a] transition"><ScrambleText text="Craft" /></a>
          <a href="#contact" className="hover:text-[#f4c56a] transition"><ScrambleText text="Connect" /></a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setPaletteOpen(true)}
            data-magnetic
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-slate-300 hover:border-[#f4c56a]/45 hover:text-[#fce3a6] transition cursor-pointer"
            title="Quick Navigation (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-[#f4c56a]" />
            <span>Quick Jump</span>
          </button>
          <MagneticButton
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-[#f4c56a] hover:border-[#f4c56a]/40 transition"
          >
            <Github className="w-4 h-4" />
          </MagneticButton>
          <MagneticButton
            href={PROFILE.linkedin}
            target="_blank"
            rel="noreferrer"
            className="p-2 rounded-full bg-white/5 border border-white/10 text-slate-300 hover:text-[#f4c56a] hover:border-[#f4c56a]/40 transition"
          >
            <Linkedin className="w-4 h-4" />
          </MagneticButton>
          <MagneticButton
            href="#contact"
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#f4c56a] to-[#df9f34] text-[#09080f] font-bold text-xs shadow-lg shadow-amber-500/15"
          >
            Connect
          </MagneticButton>
        </div>
      </motion.header>

      <main id="top" className="relative z-20 max-w-6xl mx-auto px-4 sm:px-6 pt-28 pb-24 space-y-28">
        {/* MONUMENTAL EXHIBITION HERO (Techfest-Inspired Spatial Stage) */}
        <section
          ref={heroRef}
          className="relative min-h-[82vh] flex flex-col justify-center items-center text-center pt-6 pb-8"
        >
          {/* Floating 3D Astrolabe Core Centered behind / around Headline */}
          <motion.div
            style={{ scale: heroCoreScale, opacity: heroCoreOpacity }}
            initial={{ opacity: 0, scale: 0.85 }}
            animate={{ opacity: 0.9, scale: 1 }}
            transition={{ duration: 1.4, delay: 1.05, ease: easeExpo }}
            className="relative mb-2 animate-float-slow"
          >
            <div className="relative flex items-center justify-center">
              <div className="absolute w-[310px] h-[310px] rounded-full border border-[#f4c56a]/15 animate-orbit-slow pointer-events-none" />
              <Hero3DCore />
            </div>
          </motion.div>

          <motion.div style={{ y: heroTitleY }} className="max-w-4xl mx-auto space-y-6 -mt-6">
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7, delay: 1.15, ease: easeExpo }}
              className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full aether-panel border border-[#f4c56a]/30 text-xs tracking-widest uppercase text-[#fce3a6]"
            >
              <span className="w-1.5 h-1.5 rounded-full bg-[#f4c56a] animate-pulse" />
              <AnimatePresence mode="wait">
                <motion.span
                  key={roleIdx}
                  initial={{ y: 8, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -8, opacity: 0 }}
                  transition={{ duration: 0.35 }}
                >
                  Open to {HERO_SUBROLES[roleIdx]}
                </motion.span>
              </AnimatePresence>
            </motion.div>

            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-display font-bold leading-[1.03] tracking-tight text-white">
              <MaskedReveal delay={1.2}>Crafting </MaskedReveal>
              <MaskedReveal delay={1.28}>
                <span className="font-editorial italic font-semibold text-gradient pr-1">
                  Intelligent
                </span>{" "}
              </MaskedReveal>
              <MaskedReveal delay={1.34}>Software, </MaskedReveal>
              <br className="hidden sm:block" />
              <MaskedReveal delay={1.4}>ML Pipelines &amp; Web Architecture.</MaskedReveal>
            </h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 1.48, ease: easeExpo }}
              className="text-slate-300 text-base sm:text-lg leading-relaxed max-w-2xl mx-auto"
            >
              I'm <strong className="text-white">Rutvi Gautami</strong> — Computer Science undergraduate at
              Darshan University (<span className="text-[#f4c56a] font-semibold">8.64 CGPA</span>) and Teaching Assistant for T-SQL &amp; Data Structures. Ready for{" "}
              <span className="text-white font-medium">Software Engineering</span>,{" "}
              <span className="text-white font-medium">Full-Stack</span>,{" "}
              <span className="text-white font-medium">Machine Learning</span> &amp;{" "}
              <span className="text-white font-medium">Data Analyst</span> internships.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 1.56, ease: easeExpo }}
              className="flex flex-wrap items-center justify-center gap-3 pt-2"
            >
              <MagneticButton
                href="#roles"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-gradient-to-r from-[#f4c56a] via-[#eab354] to-[#d99b38] text-[#09080f] font-bold text-sm shadow-xl shadow-amber-500/15"
              >
                Explore Career Tracks <ArrowUpRight className="w-4 h-4" />
              </MagneticButton>
              <MagneticButton
                href="#projects"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full aether-panel hover:border-[#f4c56a]/45 text-white font-semibold text-sm transition"
              >
                Selected Works <ArrowRight className="w-4 h-4 text-[#f4c56a]" />
              </MagneticButton>
              <MagneticButton
                href={PROFILE.techfestDrive}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 rounded-full aether-panel hover:border-[#c4b5fd]/50 text-white font-semibold text-sm transition"
              >
                <Sparkles className="w-4 h-4 text-[#f4c56a]" /> TechFest Showcase
              </MagneticButton>
            </motion.div>

            {/* Quick Coding Profile Links */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1.7, duration: 0.7 }}
              className="flex flex-wrap items-center justify-center gap-2 pt-2 text-xs text-slate-400"
            >
              <a
                href={PROFILE.leetcode}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-[#f4c56a]/40 hover:text-[#fce3a6] transition"
              >
                LeetCode ↗
              </a>
              <a
                href={PROFILE.codeforces}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-[#f4c56a]/40 hover:text-[#fce3a6] transition"
              >
                Codeforces ↗
              </a>
              <a
                href={PROFILE.hackerrank}
                target="_blank"
                rel="noreferrer"
                className="px-3 py-1 rounded-full bg-white/5 border border-white/10 hover:border-[#f4c56a]/40 hover:text-[#fce3a6] transition"
              >
                HackerRank #1 Winner ↗
              </a>
            </motion.div>
          </motion.div>

          <motion.a
            href="#metrics"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.75, y: [0, 6, 0] }}
            transition={{ opacity: { delay: 1.8 }, y: { duration: 2.2, repeat: Infinity } }}
            className="mt-10 inline-flex flex-col items-center gap-1.5 text-[11px] uppercase tracking-[0.28em] text-slate-400 hover:text-[#f4c56a] transition"
          >
            <span>Scroll to Explore</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.a>
        </section>

        {/* MARQUEE + METRICS CHAPTER */}
        <section id="metrics" className="space-y-12">
          <motion.div style={{ skewX: marqueeSkew }} className="space-y-3">
            <div className="text-center text-xs uppercase tracking-[0.3em] text-[#f4c56a]/75 font-medium">
              <ScrambleText text="Engineering & Analytical Ecosystem" triggerOnMount />
            </div>
            <TechMarquee />
          </motion.div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { label: "B.Tech CSE CGPA", target: 8.64, decimals: 2, suffix: " / 10", accent: "text-gold" },
              { label: "Teaching Assistant", target: 12, decimals: 0, suffix: " Months", accent: "text-[#e9d5ff]" },
              { label: "SVM Model Accuracy", target: 91.34, decimals: 2, suffix: "%", accent: "text-gold" },
              { label: "Major Builds", target: 6, decimals: 0, suffix: "+ Apps", accent: "text-white" }
            ].map((st, idx) => (
              <motion.div
                key={st.label}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.65, delay: idx * 0.08, ease: easeExpo }}
                className="aether-panel aether-card-glow rounded-2xl p-6 text-center"
              >
                <div className={`text-3xl sm:text-4xl font-display font-bold ${st.accent}`}>
                  <CountUp target={st.target} decimals={st.decimals} suffix={st.suffix} />
                </div>
                <div className="text-xs text-slate-400 mt-1.5 tracking-wide">{st.label}</div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* ROLES I CAN STEP INTO (SWE, ML, DATA ANALYST, FULL-STACK, BACKEND) */}
        <section id="roles" className="space-y-8">
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.28em] text-[#f4c56a] flex items-center gap-2 font-medium">
              <Compass className="w-4 h-4" /> Career Tracks
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
              <MaskedReveal>Roles Aligned With </MaskedReveal>
              <MaskedReveal delay={0.08}>
                <span className="font-editorial italic font-semibold text-gradient">My Skillset</span>
              </MaskedReveal>
            </h2>
            <p className="text-sm sm:text-base text-slate-400 max-w-2xl">
              My experience spans backend architecture, machine learning inference, SQL analytics, and motion-rich React interfaces. Switch between roles to see exact proof points.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 aether-panel p-2 rounded-full w-fit max-w-full">
            {TARGET_ROLES.map((role) => {
              const selected = role.id === activeRoleId;
              return (
                <button
                  key={role.id}
                  onClick={() => setActiveRoleId(role.id)}
                  className={`relative px-4 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition cursor-pointer ${
                    selected ? "text-[#09080f]" : "text-slate-300 hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="activeRolePill"
                      transition={{ type: "spring", stiffness: 340, damping: 28 }}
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
              initial={{ opacity: 0, y: 18, scale: 0.99 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.99 }}
              transition={{ duration: 0.38, ease: easeExpo }}
              className={`celestial-border aether-panel rounded-3xl p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-start`}
            >
              <div className="lg:col-span-7 space-y-5">
                <div className="text-xs uppercase tracking-[0.24em] text-[#f4c56a] font-medium">
                  {activeRole.code}
                </div>
                <h3 className="text-2xl sm:text-3xl font-display font-bold text-white leading-snug">
                  {activeRole.headline}
                </h3>
                <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
                  {activeRole.pitch}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {activeRole.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-200"
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="pt-2">
                  <button
                    onClick={() => jumpToMatchingProjects(activeRole.matchingCategory)}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/5 hover:bg-white/10 border border-[#f4c56a]/40 text-[#fce3a6] text-xs font-semibold transition cursor-pointer"
                  >
                    Filter Matching {activeRole.matchingCategory} Builds <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-black/40 border border-white/10 p-6 space-y-4">
                <div className="text-xs uppercase tracking-[0.22em] text-slate-400 font-medium">
                  Verified Proof Points
                </div>
                <ul className="space-y-3.5">
                  {activeRole.proofPoints.map((pt, i) => (
                    <motion.li
                      key={pt}
                      initial={{ opacity: 0, x: 10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: i * 0.08 }}
                      className="flex items-start gap-3 text-sm text-slate-200 leading-relaxed"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#f4c56a] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </motion.li>
                  ))}
                </ul>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* SELECTED WORKS EXHIBITION */}
        <section id="projects" className="space-y-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1.5">
              <span className="text-xs uppercase tracking-[0.28em] text-[#f4c56a] font-medium">
                Exhibition Showcase
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
                <MaskedReveal>Selected </MaskedReveal>
                <MaskedReveal delay={0.08}>
                  <span className="font-editorial italic font-semibold text-gradient">Works</span>
                </MaskedReveal>
              </h2>
              <p className="text-sm text-slate-400">
                Select any project card to explore architecture diagrams, benchmarks, and repositories.
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 aether-panel p-1.5 rounded-full">
              {categories.map((cat) => {
                const active = filter === cat;
                return (
                  <button
                    key={cat}
                    onClick={() => setFilter(cat)}
                    className={`relative px-4 py-1.5 rounded-full text-xs font-semibold transition cursor-pointer ${
                      active ? "text-[#09080f]" : "text-slate-300 hover:text-white"
                    }`}
                  >
                    {active && (
                      <motion.span
                        layoutId="activeFilterPill"
                        transition={{ type: "spring", stiffness: 360, damping: 28 }}
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-[#f4c56a] to-[#e0a642] shadow-lg"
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
                  initial={{ opacity: 0, scale: 0.94, y: 20 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: -15 }}
                  transition={{ duration: 0.45, ease: easeExpo }}
                >
                  <SpotlightCard
                    onClick={() => setSelectedProject(proj)}
                    className="h-full rounded-3xl p-6 cursor-pointer"
                  >
                    <div className="space-y-3.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="text-[11px] font-medium px-3 py-1 rounded-full bg-[#f4c56a]/12 text-[#fce3a6] border border-[#f4c56a]/25">
                          {proj.badge}
                        </span>
                        <ArrowUpRight className="w-4 h-4 text-slate-400" />
                      </div>
                      <div>
                        <h3 className="text-lg font-display font-bold text-white leading-snug">{proj.title}</h3>
                        <p className="text-xs text-slate-400 mt-0.5">{proj.subtitle}</p>
                      </div>
                      <p className="text-sm text-slate-300 leading-relaxed">{proj.summary}</p>
                    </div>

                    <div className="flex flex-wrap gap-1.5 mt-5 pt-4 border-t border-white/10">
                      {proj.stack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 text-slate-300"
                        >
                          {t}
                        </span>
                      ))}
                      {proj.stack.length > 4 && (
                        <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-[#f4c56a]/10 text-[#fce3a6]">
                          +{proj.stack.length - 4} more
                        </span>
                      )}
                    </div>
                  </SpotlightCard>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        </section>

        {/* CHRONICLE: EXPERIENCE & EDUCATION */}
        <section id="experience" ref={timelineRef} className="grid lg:grid-cols-2 gap-12">
          <div className="space-y-6">
            <div className="flex items-center gap-2 text-[#f4c56a] text-xs uppercase tracking-[0.26em] font-medium">
              <Briefcase className="w-4 h-4" /> Experience &amp; Leadership
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
              <MaskedReveal>Mentorship &amp; </MaskedReveal>
              <MaskedReveal delay={0.08}>
                <span className="font-editorial italic font-semibold text-gold">Campus Impact</span>
              </MaskedReveal>
            </h2>

            <div className="relative pl-6 space-y-5">
              <div className="absolute left-2 top-2 bottom-2 w-[1.5px] bg-white/10" />
              <motion.div
                style={{ scaleY: timelineHeight }}
                className="absolute left-2 top-2 bottom-2 w-[1.5px] origin-top bg-gradient-to-b from-[#f4c56a] via-[#c4b5fd] to-[#f472b6]"
              />

              {EXPERIENCE.map((item, idx) => (
                <motion.div
                  key={item.role}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{ duration: 0.65, delay: idx * 0.1, ease: easeExpo }}
                  className="relative aether-panel aether-card-glow rounded-2xl p-5 space-y-2"
                >
                  <span className="absolute -left-[21px] top-6 w-2.5 h-2.5 rounded-full bg-[#f4c56a] ring-4 ring-[#04040a]" />
                  <div className="flex justify-between items-start gap-2 flex-wrap">
                    <div>
                      <h3 className="font-display font-bold text-white text-base">{item.role}</h3>
                      <p className="text-xs text-[#fce3a6]">{item.org}</p>
                    </div>
                    <span className="text-xs px-3 py-0.5 rounded-full bg-white/5 text-slate-300 border border-white/10">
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
            className="space-y-5"
          >
            <div className="flex items-center gap-2 text-[#c4b5fd] text-xs uppercase tracking-[0.26em] font-medium">
              <GraduationCap className="w-4 h-4" /> Academic Chronicle
            </div>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
              <MaskedReveal>Education &amp; </MaskedReveal>
              <MaskedReveal delay={0.08}>
                <span className="font-editorial italic font-semibold text-gradient">Distinctions</span>
              </MaskedReveal>
            </h2>
            <div className="space-y-3.5">
              <div className="aether-panel aether-card-glow rounded-2xl p-5 flex justify-between items-center gap-4">
                <div>
                  <h3 className="font-display font-bold text-white">Darshan University</h3>
                  <p className="text-xs text-slate-400">B.Tech in Computer Science &amp; Engineering (2024 – 2028)</p>
                </div>
                <span className="text-xs font-semibold px-3.5 py-1 rounded-full bg-[#f4c56a]/15 text-[#fce3a6] border border-[#f4c56a]/30 whitespace-nowrap">
                  8.64 CGPA
                </span>
              </div>
              <div className="aether-panel rounded-2xl p-4 flex justify-between items-center gap-4">
                <div>
                  <h3 className="font-semibold text-white text-sm">Gangotri International School, Gondal</h3>
                  <p className="text-xs text-slate-400">Class 12 CBSE (Science — PCM)</p>
                </div>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-slate-200 border border-white/10">
                  76%
                </span>
              </div>
              <div className="aether-panel rounded-2xl p-4 flex justify-between items-center gap-4">
                <div>
                  <h3 className="font-semibold text-white text-sm">Auro English School, Gondal</h3>
                  <p className="text-xs text-slate-400">Class 10 CBSE</p>
                </div>
                <span className="text-xs font-medium px-3 py-1 rounded-full bg-white/5 text-slate-200 border border-white/10">
                  86%
                </span>
              </div>

              <div className="celestial-border aether-panel rounded-2xl p-5 space-y-2">
                <div className="flex items-center gap-2 text-[#f4c56a] font-bold text-sm">
                  <Trophy className="w-4 h-4" /> Competitive Programming &amp; Hackathons
                </div>
                <p className="text-sm text-slate-300 leading-relaxed">
                  <strong>1st Position</strong> in a competitive HackerRank coding contest • Smart India Hackathon (SIH) 2026 • CodeVita &amp; Logic Nova participant.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* TECHNICAL CRAFT */}
        <section id="skills" className="space-y-6">
          <div className="space-y-1">
            <span className="text-xs uppercase tracking-[0.28em] text-[#f4c56a] flex items-center gap-2 font-medium">
              <Code2 className="w-4 h-4" /> Technical Craft
            </span>
            <h2 className="text-3xl sm:text-4xl font-display font-bold text-white">
              <MaskedReveal>Stack &amp; </MaskedReveal>
              <MaskedReveal delay={0.08}>
                <span className="font-editorial italic font-semibold text-gradient">Foundations</span>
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
                transition={{ duration: 0.65, delay: idx * 0.08, ease: easeExpo }}
                className="aether-panel aether-card-glow rounded-3xl p-6 space-y-3.5"
              >
                <h3 className="text-xs uppercase tracking-[0.22em] font-semibold text-[#f4c56a]">
                  {group.group}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {group.items.map((skill) => (
                    <motion.span
                      key={skill}
                      whileHover={{ y: -2, scale: 1.04 }}
                      className="text-xs px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-slate-200 hover:border-[#f4c56a]/45 transition"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* FINAL EXHIBITION CONTACT STAGE */}
        <section id="contact">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.8, ease: easeExpo }}
            className="celestial-border aether-panel rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8"
          >
            <div className="space-y-3 max-w-xl">
              <span className="text-xs uppercase tracking-[0.28em] text-[#f4c56a] font-medium">
                Start a Conversation
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white leading-tight">
                Available for{" "}
                <span className="font-editorial italic font-semibold text-gradient">
                  Software, Full-Stack, ML &amp; Data
                </span>{" "}
                Internships
              </h2>
              <p className="text-sm text-slate-300 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#f4c56a]" /> {PROFILE.location} • {PROFILE.phone}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton
                onClick={copyEmail}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full bg-gradient-to-r from-[#f4c56a] to-[#df9f34] text-[#09080f] font-bold text-sm cursor-pointer shadow-lg shadow-amber-500/15"
              >
                {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedEmail ? "Email Copied!" : PROFILE.email}
              </MagneticButton>
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full aether-panel border border-white/15 text-white font-semibold text-sm hover:border-[#f4c56a]/50 transition"
              >
                <Mail className="w-4 h-4 text-[#f4c56a]" /> Send Mail
              </MagneticButton>
              <MagneticButton
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 px-5 py-3 rounded-full aether-panel border border-white/15 text-white font-semibold text-sm hover:border-[#f4c56a]/50 transition"
              >
                LinkedIn <ExternalLink className="w-4 h-4 text-[#f4c56a]" />
              </MagneticButton>
            </div>
          </motion.div>
        </section>
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
