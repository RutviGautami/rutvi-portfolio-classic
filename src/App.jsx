import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  ExternalLink,
  Github,
  Layers,
  LayoutGrid,
  Linkedin,
  List,
  Mail,
  MapPin,
  Search,
  Sparkles
} from "lucide-react";

import Hero3DCore from "./components/Hero3DCore";
import MagneticButton from "./components/MagneticButton";
import MagneticCursor from "./components/MagneticCursor";
import ScrollSnapRail from "./components/ScrollSnapRail";
import InteractiveTimeline from "./components/InteractiveTimeline";
import ProjectModal from "./components/ProjectModal";
import CommandPalette from "./components/CommandPalette";
import {
  AnimatedStatValue,
  easeExpo,
  MaskedReveal,
  MotionTiltCard
} from "./components/MotionPrimitives";
import { PROFILE, PROJECTS, SKILLS, STATS, TARGET_ROLES } from "./data/portfolioData";

const HERO_ROLES = [
  "Software Engineer",
  "Full-Stack Developer",
  "ML & AI Engineer",
  "Data & SQL Analyst"
];

export default function App() {
  const [roleCycleIdx, setRoleCycleIdx] = useState(0);
  const [activeRoleId, setActiveRoleId] = useState(TARGET_ROLES[0].id);
  const [filter, setFilter] = useState("All");
  const [projectView, setProjectView] = useState("grid");
  const [hoveredIdx, setHoveredIdx] = useState(0);
  const [selectedProject, setSelectedProject] = useState(null);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const { scrollY, scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

  // Scroll velocity for kinetic marquee skew
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 40, stiffness: 280 });
  const marqueeSkew = useTransform(smoothVelocity, [-1600, 1600], [-6, 6]);

  useEffect(() => {
    const id = setInterval(() => {
      setRoleCycleIdx((prev) => (prev + 1) % HERO_ROLES.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  const categories = ["All", "Full-Stack", "AI & ML", "Data Analytics", "Creative Web"];
  const visibleProjects =
    filter === "All" ? PROJECTS : PROJECTS.filter((p) => p.category === filter);
  const activePreview =
    visibleProjects[Math.min(hoveredIdx, visibleProjects.length - 1)] || visibleProjects[0];
  const activeRole =
    TARGET_ROLES.find((r) => r.id === activeRoleId) || TARGET_ROLES[0];

  const jumpToProjectsWithCategory = (category) => {
    setFilter(category);
    setHoveredIdx(0);
    const el = document.getElementById("projects");
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const copyEmail = () => {
    navigator.clipboard.writeText(PROFILE.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  return (
    <div className="studio-backdrop min-h-screen text-[#faf5fb] overflow-x-hidden">
      {/* Custom Fluid Magnetic Cursor */}
      <MagneticCursor />

      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-[#ff4da6] via-[#ff7a59] to-[#c084fc] shadow-[0_0_14px_rgba(255,77,166,0.7)]"
      />

      {/* Sticky Glass Navbar */}
      <motion.header
        initial={{ y: -36, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.75, ease: easeExpo }}
        className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-6xl nav-glass rounded-full px-5 py-2.5 flex items-center justify-between shadow-2xl"
      >
        <motion.a
          href="#top"
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
          data-cursor="HOME"
          className="flex items-center gap-2.5 group"
        >
          <motion.span
            whileHover={{ rotate: 180 }}
            transition={{ type: "spring", stiffness: 260, damping: 16 }}
            className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ff4da6] to-[#ff7a59] flex items-center justify-center font-display font-bold text-white text-xs shadow-lg shadow-pink-500/25"
          >
            RG
          </motion.span>
          <span className="font-display font-bold text-sm sm:text-base tracking-tight text-white">
            Rutvi <span className="font-editorial italic font-semibold text-[#ff8ac6]">Gautami</span>
          </span>
        </motion.a>

        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-pink-100/80">
          {[
            { href: "#roles", label: "Tracks" },
            { href: "#projects", label: "Projects" },
            { href: "#experience", label: "Timeline" },
            { href: "#contact", label: "Contact" }
          ].map((link) => (
            <motion.a
              key={link.href}
              href={link.href}
              data-cursor="GO"
              whileHover={{ y: -2, color: "#ff78bc" }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: "spring", stiffness: 360, damping: 20 }}
              className="relative py-1 group"
            >
              {link.label}
              <span className="absolute left-0 right-0 bottom-0 h-[1.5px] scale-x-0 group-hover:scale-x-100 transition-transform origin-left bg-gradient-to-r from-[#ff4da6] to-[#ff7a59]" />
            </motion.a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <motion.button
            type="button"
            onClick={() => setPaletteOpen(true)}
            data-cursor="SEARCH"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-pink-300/20 text-xs text-pink-100 hover:border-[#ff4da6] cursor-pointer transition"
            title="Quick Jump (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-[#ff78bc]" />
            <span className="font-mono text-[11px] text-pink-200/70">Ctrl+K</span>
          </motion.button>
          <motion.a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            data-cursor="GITHUB"
            whileHover={{ scale: 1.1, rotate: 6 }}
            whileTap={{ scale: 0.92 }}
            aria-label="GitHub"
            className="p-2 rounded-full bg-white/5 border border-pink-300/20 text-pink-100 hover:text-white hover:border-[#ff4da6] transition"
          >
            <Github className="w-4 h-4" />
          </motion.a>
          <MagneticButton
            href="#contact"
            data-cursor="HIRE"
            variant="primary"
            className="px-4 py-2 rounded-full text-xs font-bold"
          >
            Hire / Connect
          </MagneticButton>
        </div>
      </motion.header>

      <ScrollSnapRail />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        {/* CHAPTER 01: OVERVIEW HERO */}
        <section
          id="top"
          className="snap-chapter min-h-screen flex flex-col justify-center pt-28 pb-12"
        >
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <motion.div
                initial={{ opacity: 0, y: 16, scale: 0.96 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                transition={{ duration: 0.65, delay: 0.08, ease: easeExpo }}
                whileHover={{ scale: 1.03 }}
                className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-card text-xs tracking-wide"
              >
                <span className="w-2 h-2 rounded-full bg-[#ff4da6] animate-pulse" />
                <span className="font-mono text-pink-200/75">B.Tech CSE '28 · </span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleCycleIdx}
                    initial={{ y: 8, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -8, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="font-semibold text-[#ff8ac6]"
                  >
                    {HERO_ROLES[roleCycleIdx]}
                  </motion.span>
                </AnimatePresence>
              </motion.div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-display font-bold leading-[1.06] tracking-tight text-white">
                <MaskedReveal delay={0.14}>Engineering </MaskedReveal>
                <MaskedReveal delay={0.22}>
                  <span className="font-editorial italic font-semibold text-gradient pr-1">
                    Scalable Systems,
                  </span>
                </MaskedReveal>
                <br className="hidden sm:block" />
                <MaskedReveal delay={0.3}>ML Models &amp; Data Analytics.</MaskedReveal>
              </h1>

              <motion.p
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.36, ease: easeExpo }}
                className="text-pink-100/80 text-base sm:text-lg leading-relaxed max-w-xl"
              >
                I'm <strong className="text-white">Rutvi Gautami</strong> — Computer Science undergraduate at
                Darshan University (<span className="text-[#ff78bc] font-bold">8.64 CGPA</span>) and Teaching Assistant for T-SQL &amp; Data Structures. I build ASP.NET Core / React platforms, 91.34%-accurate ML pipelines, and SQL/SciPy analytics.
              </motion.p>

              {/* Webflow button-interactions-p1 inspired CTAs */}
              <motion.div
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.75, delay: 0.44, ease: easeExpo }}
                className="flex flex-wrap items-center gap-3.5 pt-1"
              >
                <MagneticButton
                  href="#projects"
                  variant="primary"
                  data-cursor="PROJECTS"
                  icon={ArrowUpRight}
                  className="px-6 py-3.5 rounded-full text-sm font-bold"
                >
                  Explore 8 Projects
                </MagneticButton>
                <MagneticButton
                  href="#roles"
                  variant="glass"
                  data-cursor="ROLES"
                  icon={ArrowRight}
                  className="px-6 py-3.5 rounded-full text-sm font-semibold"
                >
                  Role Fit Matrix
                </MagneticButton>
                <MagneticButton
                  href={PROFILE.techfestDrive}
                  target="_blank"
                  rel="noreferrer"
                  variant="glass"
                  data-cursor="DRIVE"
                  icon={Sparkles}
                  className="px-5 py-3.5 rounded-full text-sm font-semibold"
                >
                  TechFest Drive
                </MagneticButton>
              </motion.div>

              {/* Animated Metrics Strip with Count-Up */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                {STATS.map((st, idx) => (
                  <MotionTiltCard
                    key={st.label}
                    delay={0.5 + idx * 0.07}
                    className="rounded-2xl p-4 text-center sm:text-left"
                  >
                    <div className={`text-xl sm:text-2xl font-display font-bold ${st.accent}`}>
                      <AnimatedStatValue rawValue={st.value} />
                    </div>
                    <div className="text-[11px] text-pink-200/70 mt-0.5">{st.label}</div>
                  </MotionTiltCard>
                ))}
              </div>
            </div>

            <motion.div
              initial={{ opacity: 0, scale: 0.88, rotate: -4 }}
              animate={{ opacity: 1, scale: 1, rotate: 0 }}
              transition={{ duration: 1.0, delay: 0.2, ease: easeExpo }}
              className="lg:col-span-5 flex flex-col items-center justify-center"
            >
              <motion.div
                whileHover={{ scale: 1.04 }}
                transition={{ type: "spring", stiffness: 200, damping: 18 }}
                data-cursor="3D ORBIT"
                className="animate-float-slow"
              >
                <Hero3DCore />
              </motion.div>
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.75, duration: 0.6 }}
                whileHover={{ scale: 1.05 }}
                className="glass-card rounded-full px-4 py-1.5 text-xs text-pink-200/80 -mt-2"
              >
                Full-Stack · AI/ML · SQL &amp; Analytics
              </motion.div>
            </motion.div>
          </div>

          <motion.a
            href="#roles"
            data-cursor="NEXT"
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85, y: [0, 6, 0] }}
            transition={{ opacity: { delay: 0.9 }, y: { duration: 2.1, repeat: Infinity, ease: "easeInOut" } }}
            className="mt-8 self-center inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-pink-200/65 hover:text-[#ff78bc] transition"
          >
            <span>Scroll Chapters</span>
            <ArrowDown className="w-3.5 h-3.5" />
          </motion.a>
        </section>

        {/* KINETIC INFINITE MARQUEE RIBBON (Webflow & Blaise Posmyouck inspired) */}
        <motion.div
          style={{ skewX: marqueeSkew }}
          className="-mx-4 sm:-mx-6 overflow-hidden py-4 space-y-2 select-none border-y border-pink-400/15"
        >
          <div className="animate-marquee gap-8">
            <span className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-wider stroke-text-faint">
              SOFTWARE ENGINEER · ASP.NET CORE 10 · REACT 19 · FASTAPI · 91.34% SVM ACCURACY · T-SQL TEACHING ASSISTANT · LEETCODE ·
            </span>
            <span className="font-display font-extrabold text-2xl sm:text-3xl uppercase tracking-wider stroke-text-faint">
              SOFTWARE ENGINEER · ASP.NET CORE 10 · REACT 19 · FASTAPI · 91.34% SVM ACCURACY · T-SQL TEACHING ASSISTANT · LEETCODE ·
            </span>
          </div>
          <div className="animate-marquee-reverse gap-8">
            <span className="font-editorial italic font-bold text-2xl sm:text-3xl tracking-wide text-gradient opacity-90">
              8.64 CGPA · Darshan University · Smart India Hackathon · Retail Analytics &amp; RFM · SciPy Hypothesis Testing ·
            </span>
            <span className="font-editorial italic font-bold text-2xl sm:text-3xl tracking-wide text-gradient opacity-90">
              8.64 CGPA · Darshan University · Smart India Hackathon · Retail Analytics &amp; RFM · SciPy Hypothesis Testing ·
            </span>
          </div>
        </motion.div>

        {/* CHAPTER 02: ENGINEERING TRACKS / ROLE FIT MATRIX */}
        <section
          id="roles"
          className="snap-chapter min-h-screen flex flex-col justify-center py-20 space-y-8"
        >
          <div className="space-y-2">
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: easeExpo }}
              className="inline-block text-xs uppercase tracking-[0.26em] text-[#ff78bc] font-bold"
            >
              02 · Career Versatility
            </motion.span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
              <MaskedReveal>Target </MaskedReveal>
              <MaskedReveal delay={0.08}>
                <span className="font-editorial italic font-semibold text-gradient">
                  Engineering Tracks
                </span>
              </MaskedReveal>
            </h2>
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.6, delay: 0.14, ease: easeExpo }}
              className="text-sm sm:text-base text-pink-100/75 max-w-2xl"
            >
              Select a role focus to inspect relevant proof points, metrics, and production tools.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.6, delay: 0.18, ease: easeExpo }}
            className="flex flex-wrap gap-2 glass-card p-2 rounded-full w-fit max-w-full"
          >
            {TARGET_ROLES.map((r) => {
              const selected = r.id === activeRoleId;
              return (
                <motion.button
                  key={r.id}
                  type="button"
                  data-cursor="TRACK"
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => setActiveRoleId(r.id)}
                  className={`relative px-4 py-2 rounded-full text-xs sm:text-sm font-bold cursor-pointer transition ${
                    selected ? "text-[#140620]" : "text-pink-100/80 hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="rolePill"
                      transition={{ type: "spring", stiffness: 360, damping: 28 }}
                      className={`absolute inset-0 rounded-full bg-gradient-to-r ${r.gradient}`}
                    />
                  )}
                  <span className="relative z-10">{r.label}</span>
                </motion.button>
              );
            })}
          </motion.div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole.id}
              initial={{ opacity: 0, y: 18, scale: 0.985 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -12, scale: 0.985 }}
              transition={{ duration: 0.34, ease: easeExpo }}
            >
              <MotionTiltCard disableTilt className="rounded-3xl p-7 sm:p-10">
                <div className="grid lg:grid-cols-12 gap-8 items-start">
                  <div className="lg:col-span-7 space-y-5">
                    <div className="text-xs font-mono uppercase tracking-[0.2em] text-[#ff8a5c]">
                      {activeRole.code}
                    </div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-white leading-snug">
                      {activeRole.headline}
                    </h3>
                    <p className="text-sm sm:text-base text-pink-50/85 leading-relaxed">
                      {activeRole.pitch}
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {activeRole.tools.map((tool, i) => (
                        <motion.span
                          key={tool}
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          transition={{ delay: i * 0.04, duration: 0.25 }}
                          whileHover={{ y: -2, scale: 1.06, borderColor: "rgba(255,77,166,0.5)" }}
                          className="text-xs px-3 py-1 rounded-full bg-white/5 border border-pink-300/20 text-pink-100"
                        >
                          {tool}
                        </motion.span>
                      ))}
                    </div>
                    <MagneticButton
                      onClick={() => jumpToProjectsWithCategory(activeRole.matchingCategory)}
                      variant="primary"
                      icon={ArrowRight}
                      data-cursor="FILTER"
                      className="px-5 py-2.5 rounded-full text-xs font-bold"
                    >
                      Filter {activeRole.matchingCategory} Projects
                    </MagneticButton>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl bg-[#110822]/90 border border-pink-300/20 p-6 space-y-4">
                    <div className="text-xs uppercase tracking-[0.2em] text-[#ff78bc] font-bold">
                      Verified Proof &amp; Metrics
                    </div>
                    <ul className="space-y-3.5">
                      {activeRole.proofPoints.map((pt, i) => (
                        <motion.li
                          key={i}
                          initial={{ opacity: 0, x: 12 }}
                          animate={{ opacity: 1, x: 0 }}
                          transition={{ delay: 0.08 + i * 0.08, duration: 0.35, ease: easeExpo }}
                          className="flex items-start gap-3 text-sm text-pink-50/90 leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#ff4da6] shrink-0 mt-1" />
                          <span>{pt}</span>
                        </motion.li>
                      ))}
                    </ul>
                  </div>
                </div>
              </MotionTiltCard>
            </motion.div>
          </AnimatePresence>
        </section>

        {/* CHAPTER 03: FEATURED PROJECTS */}
        <section
          id="projects"
          className="snap-chapter min-h-screen flex flex-col justify-center py-20 space-y-8"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-2">
              <motion.span
                initial={{ opacity: 0, x: -16 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.55, ease: easeExpo }}
                className="inline-block text-xs uppercase tracking-[0.26em] text-[#ff78bc] font-bold"
              >
                03 · Selected Works ({visibleProjects.length})
              </motion.span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
                <MaskedReveal>Featured </MaskedReveal>
                <MaskedReveal delay={0.08}>
                  <span className="font-editorial italic font-semibold text-gradient">
                    Projects
                  </span>
                </MaskedReveal>
              </h2>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.55, ease: easeExpo }}
              className="flex flex-wrap items-center gap-2"
            >
              <div className="flex flex-wrap gap-1.5 glass-card p-1.5 rounded-full">
                {categories.map((cat) => {
                  const active = filter === cat;
                  return (
                    <motion.button
                      key={cat}
                      type="button"
                      data-cursor="CAT"
                      whileHover={{ scale: 1.04 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        setFilter(cat);
                        setHoveredIdx(0);
                      }}
                      className={`relative px-3.5 py-1.5 rounded-full text-xs font-bold cursor-pointer transition ${
                        active ? "text-[#140620]" : "text-pink-100/80 hover:text-white"
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="projFilterPill"
                          transition={{ type: "spring", stiffness: 360, damping: 28 }}
                          className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff7a59]"
                        />
                      )}
                      <span className="relative z-10">{cat}</span>
                    </motion.button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 glass-card p-1 rounded-full">
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setProjectView("grid")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${
                    projectView === "grid" ? "bg-pink-500/25 text-white" : "text-pink-200/70"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" /> Cards
                </motion.button>
                <motion.button
                  type="button"
                  whileTap={{ scale: 0.94 }}
                  onClick={() => setProjectView("index")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${
                    projectView === "index" ? "bg-pink-500/25 text-white" : "text-pink-200/70"
                  }`}
                >
                  <List className="w-3.5 h-3.5" /> Index
                </motion.button>
              </div>
            </motion.div>
          </div>

          <AnimatePresence mode="wait">
            {projectView === "grid" ? (
              <motion.div
                key={`grid-${filter}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.3, ease: easeExpo }}
                className="grid md:grid-cols-2 lg:grid-cols-3 gap-6"
              >
                {visibleProjects.map((proj, idx) => (
                  <MotionTiltCard
                    key={proj.id}
                    delay={idx * 0.06}
                    data-cursor="EXPAND"
                    onClick={() => setSelectedProject(proj)}
                    className="rounded-3xl p-6 cursor-pointer group h-full"
                  >
                    <div className="h-full flex flex-col justify-between gap-5">
                      <div className="space-y-3">
                        <div className="flex items-center justify-between gap-2">
                          <motion.span
                            whileHover={{ scale: 1.05 }}
                            className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${proj.accentChip}`}
                          >
                            {proj.badge}
                          </motion.span>
                          <span className="text-xs font-mono text-pink-200/55">{proj.code}</span>
                        </div>

                        <div>
                          <h3 className="text-lg font-display font-bold text-white group-hover:text-[#ff8ac6] transition-colors">
                            {proj.title}
                          </h3>
                          <p className="text-xs text-pink-200/70 mt-0.5">{proj.subtitle}</p>
                        </div>

                        <p className="text-sm text-pink-50/85 leading-relaxed">{proj.summary}</p>
                      </div>

                      <div className="space-y-3 pt-3 border-t border-pink-300/15">
                        <div className="flex flex-wrap gap-1.5">
                          {proj.stack.slice(0, 4).map((t) => (
                            <motion.span
                              key={t}
                              whileHover={{ y: -2, scale: 1.05 }}
                              className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 text-pink-100/90"
                            >
                              {t}
                            </motion.span>
                          ))}
                        </div>

                        <div className="flex items-center justify-between text-xs font-semibold pt-1">
                          <span className="text-[#ff8a5c] inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                            Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                          </span>
                          <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                            {proj.liveUrl && (
                              <motion.a
                                href={proj.liveUrl}
                                target="_blank"
                                rel="noreferrer"
                                data-cursor="LIVE"
                                whileHover={{ scale: 1.1, color: "#ff78bc" }}
                                className="text-pink-100 inline-flex items-center gap-1"
                              >
                                Live <ExternalLink className="w-3 h-3" />
                              </motion.a>
                            )}
                            {proj.repoUrl && (
                              <motion.a
                                href={proj.repoUrl}
                                target="_blank"
                                rel="noreferrer"
                                data-cursor="CODE"
                                whileHover={{ scale: 1.1, color: "#ff78bc" }}
                                className="text-pink-100 inline-flex items-center gap-1"
                              >
                                Code <Github className="w-3 h-3" />
                              </motion.a>
                            )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </MotionTiltCard>
                ))}
              </motion.div>
            ) : (
              activePreview && (
                <motion.div
                  key={`index-${filter}`}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3, ease: easeExpo }}
                  className="grid lg:grid-cols-12 gap-8 items-start"
                >
                  <div className="lg:col-span-7 divide-y divide-pink-300/15 border-y border-pink-300/15">
                    {visibleProjects.map((proj, idx) => {
                      const isActive = proj.id === activePreview.id;
                      return (
                        <motion.div
                          key={proj.id}
                          initial={{ opacity: 0, x: -16 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, amount: 0.1 }}
                          transition={{ duration: 0.4, delay: idx * 0.04, ease: easeExpo }}
                          whileHover={{ x: 6 }}
                          data-cursor="INSPECT"
                          onMouseEnter={() => setHoveredIdx(idx)}
                          onClick={() => setSelectedProject(proj)}
                          className={`relative flex items-center justify-between gap-4 py-4 px-3 rounded-xl cursor-pointer transition-colors ${
                            isActive ? "" : "hover:bg-white/[0.03]"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="activeProjRow"
                              transition={{ type: "spring", stiffness: 350, damping: 30 }}
                              className="absolute inset-0 rounded-xl bg-pink-500/12 pointer-events-none"
                            />
                          )}
                          <div className="relative z-10 flex items-center gap-4 min-w-0">
                            <span
                              className={`text-xs font-mono font-bold ${
                                isActive ? "text-[#ff4da6]" : "text-pink-200/45"
                              }`}
                            >
                              {proj.code}
                            </span>
                            <div className="min-w-0">
                              <h3 className="font-display font-bold text-base sm:text-lg text-white truncate">
                                {proj.title}
                              </h3>
                              <p className="text-xs text-pink-200/70 truncate">
                                {proj.category} · {proj.subtitle}
                              </p>
                            </div>
                          </div>
                          <ArrowUpRight
                            className={`relative z-10 w-4 h-4 shrink-0 transition-transform ${
                              isActive ? "text-[#ff8a5c] translate-x-0.5 -translate-y-0.5" : "text-pink-200/45"
                            }`}
                          />
                        </motion.div>
                      );
                    })}
                  </div>

                  <div className="lg:col-span-5 lg:sticky lg:top-24">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePreview.id}
                        initial={{ opacity: 0, y: 12, scale: 0.98 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -10, scale: 0.98 }}
                        transition={{ duration: 0.25, ease: easeExpo }}
                        className="glass-card rounded-3xl p-6 space-y-4"
                      >
                        <span
                          className={`inline-block text-[11px] font-semibold px-3 py-1 rounded-full border ${activePreview.accentChip}`}
                        >
                          {activePreview.badge}
                        </span>
                        <h3 className="text-xl font-display font-bold text-white">
                          {activePreview.title}
                        </h3>
                        <p className="text-sm text-pink-50/85 leading-relaxed">
                          {activePreview.summary}
                        </p>
                        <div className="rounded-2xl bg-[#110822]/90 border border-pink-400/20 p-3.5 space-y-1">
                          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#ff8a5c]">
                            <Layers className="w-3.5 h-3.5" /> Architecture Flow
                          </div>
                          <p className="text-xs font-mono text-pink-100/85">
                            {activePreview.architecture}
                          </p>
                        </div>
                        <div className="flex flex-wrap gap-2.5 pt-1">
                          <MagneticButton
                            onClick={() => setSelectedProject(activePreview)}
                            variant="primary"
                            icon={ArrowUpRight}
                            data-cursor="EXPAND"
                            className="px-4 py-2 rounded-full text-xs font-bold"
                          >
                            Full Details
                          </MagneticButton>
                          {activePreview.liveUrl && (
                            <MagneticButton
                              href={activePreview.liveUrl}
                              target="_blank"
                              rel="noreferrer"
                              variant="glass"
                              data-cursor="DEMO"
                              icon={ExternalLink}
                              className="px-4 py-2 rounded-full text-xs font-semibold"
                            >
                              Live Demo
                            </MagneticButton>
                          )}
                        </div>
                      </motion.div>
                    </AnimatePresence>
                  </div>
                </motion.div>
              )
            )}
          </AnimatePresence>
        </section>

        {/* CHAPTER 04: INTERACTIVE ANIMATED TIMELINE & TECHNICAL SKILLS */}
        <section
          id="experience"
          className="snap-chapter min-h-screen flex flex-col justify-center py-20 space-y-10"
        >
          <div className="space-y-2">
            <motion.span
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.55, ease: easeExpo }}
              className="inline-block text-xs uppercase tracking-[0.26em] text-[#ff78bc] font-bold"
            >
              04 · Background &amp; Craft
            </motion.span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
              <MaskedReveal>Interactive </MaskedReveal>
              <MaskedReveal delay={0.08}>
                <span className="font-editorial italic font-semibold text-gradient">
                  Timeline &amp; Stack
                </span>
              </MaskedReveal>
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-8 items-start">
            {/* Left: Dynamic Scroll-Drawing Interactive Timeline */}
            <div className="lg:col-span-7">
              <InteractiveTimeline />
            </div>

            {/* Right: Technical Skills Stack */}
            <div className="lg:col-span-5 space-y-4">
              <div className="text-xs uppercase tracking-[0.2em] text-[#ff78bc] font-bold pb-1">
                Core Proficiencies &amp; Tooling
              </div>

              {SKILLS.map((sg, gi) => (
                <MotionTiltCard
                  key={sg.group}
                  delay={0.06 + gi * 0.07}
                  className="rounded-2xl p-5 space-y-2.5"
                >
                  <div className="text-xs uppercase tracking-[0.18em] text-[#ff8a5c] font-bold">
                    {sg.group}
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {sg.items.map((skill, si) => (
                      <motion.span
                        key={skill}
                        initial={{ opacity: 0, scale: 0.88 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true, amount: 0.2 }}
                        transition={{ delay: gi * 0.04 + si * 0.02, duration: 0.28 }}
                        whileHover={{ y: -2, scale: 1.07, borderColor: "rgba(255,77,166,0.6)" }}
                        className="text-xs px-2.5 py-1 rounded-full bg-white/5 border border-pink-300/15 text-pink-50/90 cursor-default"
                      >
                        {skill}
                      </motion.span>
                    ))}
                  </div>
                </MotionTiltCard>
              ))}

              {/* Problem Solving Links */}
              <MotionTiltCard delay={0.35} className="rounded-2xl p-5 space-y-3">
                <div className="text-xs uppercase tracking-[0.18em] text-[#5eead4] font-bold">
                  Problem Solving Profiles
                </div>
                <div className="flex flex-wrap gap-2">
                  {[
                    { label: "LeetCode", href: PROFILE.leetcode },
                    { label: "Codeforces", href: PROFILE.codeforces },
                    { label: "HackerRank", href: PROFILE.hackerrank },
                    { label: "GitHub", href: PROFILE.github }
                  ].map((item) => (
                    <motion.a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor="OPEN"
                      whileHover={{ y: -2, scale: 1.06, borderColor: "#ff4da6" }}
                      whileTap={{ scale: 0.94 }}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-pink-300/20 text-xs font-semibold text-pink-100 hover:text-white transition"
                    >
                      <Code2 className="w-3.5 h-3.5 text-[#ff8a5c]" />
                      {item.label}
                    </motion.a>
                  ))}
                </div>
              </MotionTiltCard>
            </div>
          </div>
        </section>

        {/* CHAPTER 05: CONTACT & FOOTER */}
        <section id="contact" className="snap-chapter py-20 space-y-8">
          <MotionTiltCard className="rounded-3xl p-8 sm:p-12">
            <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="space-y-3 max-w-xl">
                <span className="text-xs uppercase tracking-[0.26em] text-[#ff78bc] font-bold">
                  05 · Connect
                </span>
                <h2 className="text-3xl sm:text-4xl font-display font-bold text-white leading-tight">
                  <MaskedReveal>Open for </MaskedReveal>
                  <MaskedReveal delay={0.06}>
                    <span className="font-editorial italic font-semibold text-gradient">
                      Software, Full-Stack, ML &amp; Data
                    </span>
                  </MaskedReveal>{" "}
                  <MaskedReveal delay={0.12}>Roles</MaskedReveal>
                </h2>
                <p className="text-sm text-pink-100/80 flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-[#ff4da6] animate-bounce" /> {PROFILE.location} · {PROFILE.phone}
                </p>
              </div>

              <div className="flex flex-wrap gap-3">
                <MagneticButton
                  onClick={copyEmail}
                  variant="primary"
                  data-cursor="COPY"
                  className="px-5 py-3.5 rounded-full text-sm font-bold"
                >
                  {copiedEmail ? <Check className="w-4 h-4 text-emerald-300" /> : <Copy className="w-4 h-4" />}
                  {copiedEmail ? "Email Copied!" : PROFILE.email}
                </MagneticButton>
                <MagneticButton
                  href={`mailto:${PROFILE.email}`}
                  variant="glass"
                  data-cursor="MAIL"
                  icon={Mail}
                  className="px-5 py-3.5 rounded-full text-sm font-semibold"
                >
                  Mail
                </MagneticButton>
                <MagneticButton
                  href={PROFILE.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  variant="glass"
                  data-cursor="LINKEDIN"
                  icon={Linkedin}
                  className="px-5 py-3.5 rounded-full text-sm font-semibold"
                >
                  LinkedIn
                </MagneticButton>
              </div>
            </div>
          </MotionTiltCard>

          <motion.footer
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center text-xs text-pink-200/50 pb-6"
          >
            © {new Date().getFullYear()} {PROFILE.name} · B.Tech CSE, Darshan University
          </motion.footer>
        </section>
      </main>

      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
      <CommandPalette
        open={paletteOpen}
        onClose={setPaletteOpen}
        onSelectProject={(p) => setSelectedProject(p)}
      />
    </div>
  );
}
