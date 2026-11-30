import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  Briefcase,
  Check,
  CheckCircle2,
  Code2,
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
  Sparkles,
  Trophy
} from "lucide-react";

import Hero3DCore from "./components/Hero3DCore";
import MagneticButton from "./components/MagneticButton";
import ScrollSnapRail from "./components/ScrollSnapRail";
import ProjectModal from "./components/ProjectModal";
import CommandPalette from "./components/CommandPalette";
import { EXPERIENCE, PROFILE, PROJECTS, SKILLS, STATS, TARGET_ROLES } from "./data/portfolioData";

const easeExpo = [0.16, 1, 0.3, 1];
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

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 28, restDelta: 0.001 });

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
      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] origin-left z-50 bg-gradient-to-r from-[#ff4da6] via-[#ff7a59] to-[#c084fc]"
      />

      {/* Sticky Glass Navbar */}
      <header className="fixed top-4 left-1/2 -translate-x-1/2 z-40 w-[94%] max-w-6xl nav-glass rounded-full px-5 py-2.5 flex items-center justify-between shadow-2xl">
        <a href="#top" className="flex items-center gap-2.5 group">
          <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#ff4da6] to-[#ff7a59] flex items-center justify-center font-display font-bold text-white text-xs shadow-lg shadow-pink-500/25 group-hover:rotate-12 transition-transform">
            RG
          </span>
          <span className="font-display font-bold text-sm sm:text-base tracking-tight text-white">
            Rutvi <span className="font-editorial italic font-semibold text-[#ff8ac6]">Gautami</span>
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6 text-xs font-semibold text-pink-100/80">
          <a href="#roles" className="hover:text-[#ff78bc] transition">
            Tracks
          </a>
          <a href="#projects" className="hover:text-[#ff78bc] transition">
            Projects
          </a>
          <a href="#experience" className="hover:text-[#ff78bc] transition">
            Experience
          </a>
          <a href="#contact" className="hover:text-[#ff78bc] transition">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setPaletteOpen(true)}
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-pink-300/20 text-xs text-pink-100 hover:border-[#ff4da6] cursor-pointer transition"
            title="Quick Jump (Ctrl+K)"
          >
            <Search className="w-3.5 h-3.5 text-[#ff78bc]" />
            <span className="font-mono text-[11px] text-pink-200/70">Ctrl+K</span>
          </button>
          <a
            href={PROFILE.github}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            className="p-2 rounded-full bg-white/5 border border-pink-300/20 text-pink-100 hover:text-white hover:border-[#ff4da6] transition"
          >
            <Github className="w-4 h-4" />
          </a>
          <MagneticButton
            href="#contact"
            className="px-4 py-2 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff7a59] text-white font-bold text-xs shadow-lg shadow-pink-500/20"
          >
            Hire / Connect
          </MagneticButton>
        </div>
      </header>

      <ScrollSnapRail />

      <main className="max-w-6xl mx-auto px-4 sm:px-6 space-y-6">
        {/* CHAPTER 01: OVERVIEW HERO */}
        <section
          id="top"
          className="snap-chapter min-h-screen flex flex-col justify-center pt-28 pb-12"
        >
          <div className="grid lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full glass-card text-xs tracking-wide">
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
              </div>

              <h1 className="text-4xl sm:text-5xl lg:text-[3.75rem] font-display font-bold leading-[1.06] tracking-tight text-white">
                Engineering{" "}
                <span className="font-editorial italic font-semibold text-gradient pr-1">
                  Scalable Systems,
                </span>
                <br className="hidden sm:block" />
                ML Models &amp; Data Analytics.
              </h1>

              <p className="text-pink-100/80 text-base sm:text-lg leading-relaxed max-w-xl">
                I'm <strong className="text-white">Rutvi Gautami</strong> — Computer Science undergraduate at
                Darshan University (<span className="text-[#ff78bc] font-bold">8.64 CGPA</span>) and Teaching Assistant for T-SQL &amp; Data Structures. I build ASP.NET Core / React platforms, 91.34%-accurate ML pipelines, and SQL/SciPy analytics.
              </p>

              <div className="flex flex-wrap items-center gap-3.5 pt-1">
                <MagneticButton
                  href="#projects"
                  className="px-6 py-3.5 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff7a59] text-white font-bold text-sm shadow-xl shadow-pink-500/25"
                >
                  Explore 8 Projects <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
                <MagneticButton
                  href="#roles"
                  className="px-6 py-3.5 rounded-full glass-card text-white font-semibold text-sm"
                >
                  Role Fit Matrix <ArrowRight className="w-4 h-4 text-[#ff78bc]" />
                </MagneticButton>
                <MagneticButton
                  href={PROFILE.techfestDrive}
                  target="_blank"
                  rel="noreferrer"
                  className="px-5 py-3.5 rounded-full glass-card text-white font-semibold text-sm"
                >
                  <Sparkles className="w-4 h-4 text-[#ff8a5c]" /> TechFest Drive
                </MagneticButton>
              </div>

              {/* Concise Metrics Strip */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                {STATS.map((st) => (
                  <div key={st.label} className="glass-card rounded-2xl p-4 text-center sm:text-left">
                    <div className={`text-xl sm:text-2xl font-display font-bold ${st.accent}`}>
                      {st.value}
                    </div>
                    <div className="text-[11px] text-pink-200/70 mt-0.5">{st.label}</div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col items-center justify-center">
              <div className="animate-float-slow">
                <Hero3DCore />
              </div>
              <div className="glass-card rounded-full px-4 py-1.5 text-xs text-pink-200/80 -mt-2">
                Full-Stack · AI/ML · SQL &amp; Analytics
              </div>
            </div>
          </div>

          <a
            href="#roles"
            className="mt-8 self-center inline-flex items-center gap-2 text-xs uppercase tracking-[0.22em] text-pink-200/65 hover:text-[#ff78bc] transition"
          >
            <span>Scroll Chapters</span>
            <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
          </a>
        </section>

        {/* CHAPTER 02: ENGINEERING TRACKS / ROLE FIT MATRIX */}
        <section
          id="roles"
          className="snap-chapter min-h-screen flex flex-col justify-center py-20 space-y-8"
        >
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.26em] text-[#ff78bc] font-bold">
              02 · Career Versatility
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
              Target{" "}
              <span className="font-editorial italic font-semibold text-gradient">
                Engineering Tracks
              </span>
            </h2>
            <p className="text-sm sm:text-base text-pink-100/75 max-w-2xl">
              Select a role focus to inspect relevant proof points, metrics, and production tools.
            </p>
          </div>

          <div className="flex flex-wrap gap-2 glass-card p-2 rounded-full w-fit max-w-full">
            {TARGET_ROLES.map((r) => {
              const selected = r.id === activeRoleId;
              return (
                <button
                  key={r.id}
                  type="button"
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
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeRole.id}
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: easeExpo }}
              className="glass-card rounded-3xl p-7 sm:p-10 grid lg:grid-cols-12 gap-8 items-start"
            >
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
                  {activeRole.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-xs px-3 py-1 rounded-full bg-white/5 border border-pink-300/20 text-pink-100"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
                <MagneticButton
                  onClick={() => jumpToProjectsWithCategory(activeRole.matchingCategory)}
                  className="px-5 py-2.5 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff7a59] text-white text-xs font-bold cursor-pointer"
                >
                  Filter {activeRole.matchingCategory} Projects <ArrowRight className="w-3.5 h-3.5" />
                </MagneticButton>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[#110822]/90 border border-pink-300/20 p-6 space-y-4">
                <div className="text-xs uppercase tracking-[0.2em] text-[#ff78bc] font-bold">
                  Verified Proof &amp; Metrics
                </div>
                <ul className="space-y-3.5">
                  {activeRole.proofPoints.map((pt, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-pink-50/90 leading-relaxed">
                      <CheckCircle2 className="w-4 h-4 text-[#ff4da6] shrink-0 mt-1" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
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
              <span className="text-xs uppercase tracking-[0.26em] text-[#ff78bc] font-bold">
                03 · Selected Works ({visibleProjects.length})
              </span>
              <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
                Featured{" "}
                <span className="font-editorial italic font-semibold text-gradient">
                  Projects
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <div className="flex flex-wrap gap-1.5 glass-card p-1.5 rounded-full">
                {categories.map((cat) => {
                  const active = filter === cat;
                  return (
                    <button
                      key={cat}
                      type="button"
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
                    </button>
                  );
                })}
              </div>

              <div className="flex items-center gap-1 glass-card p-1 rounded-full">
                <button
                  type="button"
                  onClick={() => setProjectView("grid")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${
                    projectView === "grid" ? "bg-pink-500/25 text-white" : "text-pink-200/70"
                  }`}
                >
                  <LayoutGrid className="w-3.5 h-3.5" /> Cards
                </button>
                <button
                  type="button"
                  onClick={() => setProjectView("index")}
                  className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${
                    projectView === "index" ? "bg-pink-500/25 text-white" : "text-pink-200/70"
                  }`}
                >
                  <List className="w-3.5 h-3.5" /> Index
                </button>
              </div>
            </div>
          </div>

          {projectView === "grid" ? (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {visibleProjects.map((proj) => (
                <div
                  key={proj.id}
                  onClick={() => setSelectedProject(proj)}
                  className="glass-card rounded-3xl p-6 cursor-pointer flex flex-col justify-between gap-5 group"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`text-[11px] font-semibold px-3 py-1 rounded-full border ${proj.accentChip}`}
                      >
                        {proj.badge}
                      </span>
                      <span className="text-xs font-mono text-pink-200/55">{proj.code}</span>
                    </div>

                    <div>
                      <h3 className="text-lg font-display font-bold text-white group-hover:text-[#ff8ac6] transition">
                        {proj.title}
                      </h3>
                      <p className="text-xs text-pink-200/70 mt-0.5">{proj.subtitle}</p>
                    </div>

                    <p className="text-sm text-pink-50/85 leading-relaxed">{proj.summary}</p>
                  </div>

                  <div className="space-y-3 pt-3 border-t border-pink-300/15">
                    <div className="flex flex-wrap gap-1.5">
                      {proj.stack.slice(0, 4).map((t) => (
                        <span
                          key={t}
                          className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 text-pink-100/90"
                        >
                          {t}
                        </span>
                      ))}
                    </div>

                    <div className="flex items-center justify-between text-xs font-semibold pt-1">
                      <span className="text-[#ff8a5c] inline-flex items-center gap-1">
                        Case Study <ArrowUpRight className="w-3.5 h-3.5" />
                      </span>
                      <div className="flex items-center gap-3" onClick={(e) => e.stopPropagation()}>
                        {proj.liveUrl && (
                          <a
                            href={proj.liveUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-pink-100 hover:text-[#ff78bc] inline-flex items-center gap-1"
                          >
                            Live <ExternalLink className="w-3 h-3" />
                          </a>
                        )}
                        {proj.repoUrl && (
                          <a
                            href={proj.repoUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="text-pink-100 hover:text-[#ff78bc] inline-flex items-center gap-1"
                          >
                            Code <Github className="w-3 h-3" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            activePreview && (
              <div className="grid lg:grid-cols-12 gap-8 items-start">
                <div className="lg:col-span-7 divide-y divide-pink-300/15 border-y border-pink-300/15">
                  {visibleProjects.map((proj, idx) => {
                    const isActive = proj.id === activePreview.id;
                    return (
                      <div
                        key={proj.id}
                        onMouseEnter={() => setHoveredIdx(idx)}
                        onClick={() => setSelectedProject(proj)}
                        className={`flex items-center justify-between gap-4 py-4 px-3 rounded-xl cursor-pointer transition-colors ${
                          isActive ? "bg-pink-500/12" : "hover:bg-white/[0.03]"
                        }`}
                      >
                        <div className="flex items-center gap-4 min-w-0">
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
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? "text-[#ff8a5c]" : "text-pink-200/45"
                          }`}
                        />
                      </div>
                    );
                  })}
                </div>

                <div className="lg:col-span-5 lg:sticky lg:top-24">
                  <div className="glass-card rounded-3xl p-6 space-y-4">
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
                        className="px-4 py-2 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff7a59] text-white font-bold text-xs cursor-pointer"
                      >
                        Full Details <ArrowUpRight className="w-3.5 h-3.5" />
                      </MagneticButton>
                      {activePreview.liveUrl && (
                        <MagneticButton
                          href={activePreview.liveUrl}
                          target="_blank"
                          rel="noreferrer"
                          className="px-4 py-2 rounded-full glass-card text-white font-semibold text-xs"
                        >
                          Live Demo <ExternalLink className="w-3.5 h-3.5 text-[#ff8a5c]" />
                        </MagneticButton>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            )
          )}
        </section>

        {/* CHAPTER 04: EXPERIENCE, EDUCATION & TECHNICAL SKILLS */}
        <section
          id="experience"
          className="snap-chapter min-h-screen flex flex-col justify-center py-20 space-y-10"
        >
          <div className="space-y-2">
            <span className="text-xs uppercase tracking-[0.26em] text-[#ff78bc] font-bold">
              04 · Background &amp; Craft
            </span>
            <h2 className="text-3xl sm:text-5xl font-display font-bold text-white">
              Experience, Education{" "}
              <span className="font-editorial italic font-semibold text-gradient">&amp; Stack</span>
            </h2>
          </div>

          <div className="grid lg:grid-cols-12 gap-7">
            {/* Left: Experience + University + Competitive Coding */}
            <div className="lg:col-span-6 space-y-5">
              <div className="glass-card rounded-3xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#ff8a5c] font-bold">
                  <GraduationCap className="w-4 h-4" /> Education
                </div>
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <h3 className="text-xl font-display font-bold text-white">Darshan University</h3>
                  <span className="font-mono text-xs font-bold text-[#ff78bc]">8.64 / 10 CGPA</span>
                </div>
                <p className="text-sm text-pink-100/80">
                  B.Tech in Computer Science &amp; Engineering (2024 – 2028) · Rajkot, Gujarat
                </p>
              </div>

              <div className="glass-card rounded-3xl p-6 space-y-5">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#ff78bc] font-bold">
                  <Briefcase className="w-4 h-4" /> Mentorship &amp; Leadership
                </div>
                {EXPERIENCE.map((exp, idx) => (
                  <div key={idx} className="border-l-2 border-[#ff4da6]/45 pl-4 space-y-1">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <h4 className="font-display font-bold text-white text-base">{exp.role}</h4>
                      <span className="font-mono text-xs text-[#ff8a5c]">{exp.duration}</span>
                    </div>
                    <div className="text-xs text-pink-200/70">{exp.org}</div>
                    <p className="text-sm text-pink-50/85 leading-relaxed">{exp.points[0]}</p>
                  </div>
                ))}
              </div>

              <div className="glass-card rounded-3xl p-6 space-y-3">
                <div className="flex items-center gap-2 text-xs uppercase tracking-wider text-[#5eead4] font-bold">
                  <Trophy className="w-4 h-4" /> Problem Solving &amp; Profiles
                </div>
                <p className="text-sm text-pink-50/85">
                  1st Position in competitive HackerRank coding contest; regular DSA practice across LeetCode &amp; Codeforces.
                </p>
                <div className="flex flex-wrap gap-2.5 pt-1">
                  {[
                    { label: "LeetCode", href: PROFILE.leetcode },
                    { label: "Codeforces", href: PROFILE.codeforces },
                    { label: "HackerRank", href: PROFILE.hackerrank },
                    { label: "GitHub", href: PROFILE.github }
                  ].map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-pink-300/20 text-xs font-semibold text-pink-100 hover:border-[#ff4da6] hover:text-white transition"
                    >
                      <Code2 className="w-3.5 h-3.5 text-[#ff8a5c]" />
                      {item.label}
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Technical Skills Grid */}
            <div className="lg:col-span-6 grid sm:grid-cols-2 lg:grid-cols-1 gap-4">
              {SKILLS.map((sg) => (
                <div key={sg.group} className="glass-card rounded-3xl p-6 space-y-3">
                  <div className="text-xs uppercase tracking-[0.2em] text-[#ff78bc] font-bold">
                    {sg.group}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {sg.items.map((skill) => (
                      <span
                        key={skill}
                        className="text-xs px-3 py-1 rounded-full bg-white/5 border border-pink-300/15 text-pink-50/90"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CHAPTER 05: CONTACT & FOOTER */}
        <section id="contact" className="snap-chapter py-20 space-y-8">
          <div className="glass-card rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
            <div className="space-y-3 max-w-xl">
              <span className="text-xs uppercase tracking-[0.26em] text-[#ff78bc] font-bold">
                05 · Connect
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-white leading-tight">
                Open for{" "}
                <span className="font-editorial italic font-semibold text-gradient">
                  Software, Full-Stack, ML &amp; Data
                </span>{" "}
                Internships
              </h2>
              <p className="text-sm text-pink-100/80 flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#ff4da6]" /> {PROFILE.location} · {PROFILE.phone}
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <MagneticButton
                onClick={copyEmail}
                className="px-5 py-3.5 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff7a59] text-white font-bold text-sm cursor-pointer shadow-lg shadow-pink-500/20"
              >
                {copiedEmail ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                {copiedEmail ? "Email Copied!" : PROFILE.email}
              </MagneticButton>
              <MagneticButton
                href={`mailto:${PROFILE.email}`}
                className="px-5 py-3.5 rounded-full glass-card text-white font-semibold text-sm"
              >
                <Mail className="w-4 h-4 text-[#ff8a5c]" /> Mail
              </MagneticButton>
              <MagneticButton
                href={PROFILE.linkedin}
                target="_blank"
                rel="noreferrer"
                className="px-5 py-3.5 rounded-full glass-card text-white font-semibold text-sm"
              >
                <Linkedin className="w-4 h-4 text-[#ff8a5c]" /> LinkedIn
              </MagneticButton>
            </div>
          </div>

          <footer className="text-center text-xs text-pink-200/50 pb-6">
            © {new Date().getFullYear()} {PROFILE.name} · B.Tech CSE, Darshan University
          </footer>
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
