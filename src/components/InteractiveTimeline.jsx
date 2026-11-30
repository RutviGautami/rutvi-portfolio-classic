import React, { useRef, useState } from "react";
import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  Calendar,
  CheckCircle2,
  Code2,
  GraduationCap,
  Sparkles,
  Trophy
} from "lucide-react";
import { easeExpo } from "./MotionPrimitives";

const TIMELINE_EVENTS = [
  {
    id: "degree",
    period: "2024 — 2028",
    type: "academic",
    title: "B.Tech in Computer Science & Engineering",
    institution: "Darshan University · Rajkot, Gujarat",
    badge: "CGPA: 8.64 / 10",
    badgeColor: "text-[#ff78bc] border-[#ff5ca8]/40 bg-[#ff4da6]/10",
    icon: GraduationCap,
    iconColor: "text-[#ff78bc]",
    description:
      "Four-year undergraduate program in Computer Science with a strong academic standing of 8.64/10 CGPA, specializing in software engineering, algorithms, AI/ML, and database architecture.",
    tags: ["Data Structures", "Algorithms", "DBMS", "Operating Systems", "Computer Networks"]
  },
  {
    id: "ta-tsql",
    period: "6 Months TA Mentorship",
    type: "mentorship",
    title: "Teaching Assistant (TA) — T-SQL",
    institution: "Department of Computer Science, Darshan University",
    badge: "Faculty-Appointed TA",
    badgeColor: "text-[#c084fc] border-[#c084fc]/40 bg-[#a855f7]/10",
    icon: Briefcase,
    iconColor: "text-[#c084fc]",
    description:
      "Mentored and guided undergraduate students during structured lab sessions on writing optimized SQL queries, joins, subqueries, transactions, triggers, and relational database schema design.",
    tags: ["T-SQL", "Relational Modeling", "Query Optimization", "Lab Mentorship"]
  },
  {
    id: "ta-dsa",
    period: "6 Months TA Mentorship",
    type: "mentorship",
    title: "Teaching Assistant (TA) — Data Structures - I",
    institution: "Department of Computer Science, Darshan University",
    badge: "Core CS Mentorship",
    badgeColor: "text-[#ff8a5c] border-[#ff8a5c]/40 bg-[#ff7a59]/10",
    icon: BookOpen,
    iconColor: "text-[#ff8a5c]",
    description:
      "Guided junior students with hands-on implementation of linear data structures in C and Java, tracing recursive call stacks, debugging pointer references, and mastering time complexity.",
    tags: ["Pointers & Recursion", "Linked Lists", "Stacks & Queues", "Big-O Analysis"]
  },
  {
    id: "contest",
    period: "Competitive Achievement",
    type: "leadership",
    title: "1st Position — Competitive Coding Contest",
    institution: "HackerRank Coding Platform",
    badge: "1st Place Winner",
    badgeColor: "text-[#5eead4] border-[#5eead4]/40 bg-[#14b8a6]/10",
    icon: Trophy,
    iconColor: "text-[#5eead4]",
    description:
      "Secured 1st Position in a timed algorithmic coding competition on HackerRank; active problem-solver practicing problem modeling across LeetCode, Codeforces, and HackerRank.",
    tags: ["Algorithm Design", "Time Optimization", "LeetCode", "Codeforces"]
  },
  {
    id: "techfest",
    period: "Campus Outreach",
    type: "leadership",
    title: "TechFest College Ambassador",
    institution: "TechFest Leadership & Campus Representation",
    badge: "Offer Letter Recipient",
    badgeColor: "text-[#f472b6] border-[#f472b6]/40 bg-[#ec4899]/10",
    icon: Award,
    iconColor: "text-[#f472b6]",
    description:
      "Selected as College Ambassador to represent TechFest across campus, fostering technical engagement, workshops, and promoting creative technology culture.",
    tags: ["Campus Leadership", "Event Coordination", "Technical Community"]
  }
];

export default function InteractiveTimeline() {
  const containerRef = useRef(null);
  const [filter, setFilter] = useState("all");

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 65%"]
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 24,
    restDelta: 0.001
  });

  const pathHeight = useTransform(smoothProgress, [0, 1], ["0%", "100%"]);

  const filteredEvents =
    filter === "all"
      ? TIMELINE_EVENTS
      : TIMELINE_EVENTS.filter((e) => e.type === filter);

  return (
    <div ref={containerRef} className="relative space-y-8">
      {/* Category Pills */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { id: "all", label: "All Milestones" },
          { id: "academic", label: "Academic" },
          { id: "mentorship", label: "Teaching Assistantships" },
          { id: "leadership", label: "Competitions & Leadership" }
        ].map((tab) => {
          const active = filter === tab.id;
          return (
            <motion.button
              key={tab.id}
              type="button"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setFilter(tab.id)}
              className={`relative px-4 py-1.5 rounded-full text-xs font-semibold cursor-pointer transition ${
                active ? "text-[#140620]" : "text-pink-100/75 hover:text-white glass-card"
              }`}
            >
              {active && (
                <motion.span
                  layoutId="timelineFilterPill"
                  transition={{ type: "spring", stiffness: 350, damping: 28 }}
                  className="absolute inset-0 rounded-full bg-gradient-to-r from-[#ff4da6] to-[#ff7a59]"
                />
              )}
              <span className="relative z-10">{tab.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Vertical Animated Timeline Stage */}
      <div className="relative pl-6 sm:pl-10 space-y-8">
        {/* Background Guide Line */}
        <div
          aria-hidden="true"
          className="absolute left-2.5 sm:left-4 top-2 bottom-2 w-[2px] bg-white/10 rounded-full"
        />

        {/* Dynamic Glowing Runner Line */}
        <motion.div
          aria-hidden="true"
          style={{ height: pathHeight }}
          className="absolute left-2.5 sm:left-4 top-2 w-[2px] bg-gradient-to-b from-[#ff4da6] via-[#ff7a59] to-[#c084fc] shadow-[0_0_12px_rgba(255,77,166,0.9)] origin-top rounded-full"
        />

        {filteredEvents.map((evt, idx) => {
          const Icon = evt.icon;
          return (
            <motion.div
              key={evt.id}
              initial={{ opacity: 0, x: -22 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: idx * 0.08, ease: easeExpo }}
              className="relative group"
            >
              {/* Glowing Pulse Milestone Node */}
              <div className="absolute -left-[23px] sm:-left-[31px] top-4 flex items-center justify-center">
                <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-br from-[#ff4da6] to-[#ff7a59] shadow-[0_0_12px_rgba(255,77,166,1)] z-10 group-hover:scale-125 transition-transform" />
                <span className="absolute w-6 h-6 rounded-full bg-[#ff4da6]/30 animate-ping pointer-events-none" />
              </div>

              {/* Milestone Card */}
              <motion.div
                whileHover={{ y: -3, scale: 1.01 }}
                transition={{ duration: 0.25 }}
                className="glass-card rounded-2xl p-5 sm:p-6 space-y-3"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="p-1.5 rounded-lg bg-white/5 border border-white/10">
                      <Icon className={`w-4 h-4 ${evt.iconColor}`} />
                    </span>
                    <span className="font-mono text-xs text-[#ff8a5c] flex items-center gap-1.5">
                      <Calendar className="w-3 h-3" />
                      {evt.period}
                    </span>
                  </div>

                  <span
                    className={`text-[11px] font-semibold px-3 py-0.5 rounded-full border ${evt.badgeColor}`}
                  >
                    {evt.badge}
                  </span>
                </div>

                <div>
                  <h3 className="text-lg sm:text-xl font-display font-bold text-white group-hover:text-[#ff8ac6] transition-colors">
                    {evt.title}
                  </h3>
                  <div className="text-xs text-pink-200/75 mt-0.5">{evt.institution}</div>
                </div>

                <p className="text-sm text-pink-50/85 leading-relaxed">{evt.description}</p>

                <div className="flex flex-wrap gap-1.5 pt-1 border-t border-pink-300/15">
                  {evt.tags.map((t) => (
                    <span
                      key={t}
                      className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/5 border border-pink-300/15 text-pink-100"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
