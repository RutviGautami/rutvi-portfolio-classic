import React from "react";

/**
 * Penrose Impossible Triangle Seal (matches incredible-space.com brand mark)
 */
export function PenroseSeal({ className = "seal", animated = false }) {
  return (
    <svg
      className={className}
      viewBox="0 0 100 100"
      fill="none"
      stroke="currentColor"
      strokeWidth={animated ? 1.5 : 2.1}
      strokeLinejoin="round"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path
        d="M50 12 91.57 84H8.43Z"
        style={animated ? { strokeDasharray: 1, animation: "drawSeal 1s cubic-bezier(.33,1,.68,1) .1s both" } : undefined}
        pathLength={1}
      />
      <path
        d="M43.07 24 77.71 84"
        style={animated ? { strokeDasharray: 1, animation: "drawSeal .8s cubic-bezier(.45,0,.55,1) .65s both" } : undefined}
        pathLength={1}
      />
      <path
        d="M84.64 72H15.36"
        style={animated ? { strokeDasharray: 1, animation: "drawSeal .8s cubic-bezier(.45,0,.55,1) .65s both" } : undefined}
        pathLength={1}
      />
      <path
        d="M22.29 84 56.93 24"
        style={animated ? { strokeDasharray: 1, animation: "drawSeal .8s cubic-bezier(.45,0,.55,1) .65s both" } : undefined}
        pathLength={1}
      />
      <g fill="currentColor" stroke="none">
        <circle cx="50" cy="12" r="0.9" />
        <circle cx="91.57" cy="84" r="0.9" />
        <circle cx="8.43" cy="84" r="0.9" />
      </g>
    </svg>
  );
}

/**
 * Fine-line 120x120 architectural doorway emblems for the 7 doors on the home colonnade.
 */
export function DoorEmblem({ doorId }) {
  switch (doorId) {
    case "systems":
      return (
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M24 35 60 16l36 19-36 19Z" />
          <path d="M24 35v18l36 19 36-19V35" />
          <path d="M24 65v18l36 19 36-19V65" />
          <path d="m24 65 36 19 36-19" />
          <path d="M60 54v18m0 12v18" />
          <path d="M38 58v14m44-14v14" strokeDasharray="2 4" />
        </svg>
      );
    case "intelligence":
      return (
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M40 88c6-8 7-19 7-27a13 13 0 0 1 26 0c0 8 1 19 7 27Z" />
          <path d="M34 92h52M56 98a4 4 0 0 0 8 0M60 48v-7" />
          <path d="M75 52c7-6 11-13 15-21" strokeDasharray="2 4" />
          <path d="M93 15v16M85 23h16M88 18l10 10M98 18 88 28" />
        </svg>
      );
    case "polar":
      return (
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="60" cy="60" r="35" />
          <ellipse cx="60" cy="60" rx="35" ry="12" strokeDasharray="3 5" />
          <line x1="16" y1="60" x2="104" y2="60" />
          <path d="M60 22v26m-7-7 7 7 7-7M60 98V72m-7 7 7-7 7 7" />
          <circle cx="60" cy="60" r="3" fill="currentColor" />
        </svg>
      );
    case "evidence":
      return (
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 60c12-16 27-25 44-25s32 9 44 25c-12 16-27 25-44 25S28 76 16 60Z" />
          <circle cx="60" cy="60" r="13" />
          <circle cx="60" cy="60" r="4" fill="currentColor" />
          <path d="M24 22h12M24 22v12M96 98H84M96 98V86" />
          <path d="M60 47V20M60 100V73" strokeDasharray="2 5" />
        </svg>
      );
    case "roles":
      return (
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 102V52a42 42 0 0 1 84 0v50" />
          <path d="M40 102V72a20 20 0 0 1 40 0v30" />
          <path d="M53 102V91a7 7 0 0 1 14 0v11" />
          <line x1="10" y1="102" x2="110" y2="102" />
          <path d="M18 20h84M18 15v10M102 15v10M60 17v6" />
        </svg>
      );
    case "chronicle":
      return (
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="60" cy="62" r="32" />
          <circle cx="60" cy="62" r="24" strokeDasharray="2 5" />
          <path d="M60 62V40M60 62l13 9" />
          <path d="M30 30a42 42 0 0 1 60 0m-11-3 11 3-2 11" />
          <circle cx="60" cy="62" r="3" fill="currentColor" />
        </svg>
      );
    case "threshold":
    default:
      return (
        <svg viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M44 102V62a16 16 0 0 1 32 0v40" />
          <line x1="14" y1="102" x2="106" y2="102" />
          <path d="M60 90C60 62 42 44 27 33" />
          <path d="M60 90C60 62 78 44 93 33" strokeDasharray="3 5" />
          <circle cx="23" cy="30" r="5" />
          <circle cx="97" cy="30" r="5" />
          <circle cx="60" cy="90" r="3" fill="currentColor" />
        </svg>
      );
  }
}

/**
 * Miniature 48x58 isometric architectural SVG icon for Archive Dialog items
 */
export function MiniArchitectureGlyph({ id }) {
  switch (id) {
    case "spms":
      return (
        <svg viewBox="0 0 48 58" fill="none" stroke="currentColor" strokeWidth="0.9">
          <path d="M5 52V12h38v40M5 12l5-6h28l5 6M15 52V26h18v26M21 52V38h6v14M15 26l3-4h12l3 4M4 54h40" />
        </svg>
      );
    case "smms":
      return (
        <svg viewBox="0 0 48 58" fill="none" stroke="currentColor" strokeWidth="0.9">
          <path d="M4 52h40M8 48V8h9v40m14 0V8h9v40M18 49V28h12v21M20 28a4 4 0 0 1 8 0M20 8h9" />
        </svg>
      );
    case "beatsync":
      return (
        <svg viewBox="0 0 48 58" fill="none" stroke="currentColor" strokeWidth="0.9">
          <path d="M4 53h40M10 48V15h28v33M10 15l14-9 14 9M24 6V2M16 43V26a8 8 0 0 1 16 0v17" />
          <ellipse cx="24" cy="31" rx="19" ry="8" transform="rotate(-30 24 31)" />
        </svg>
      );
    case "mcqhub":
      return (
        <svg viewBox="0 0 48 58" fill="none" stroke="currentColor" strokeWidth="0.9">
          <path d="M8 48V23l14-7v27M8 23l14 8 16-8-16-7M22 31v12l16-8V23M4 55h40" />
        </svg>
      );
    case "polaris":
      return (
        <svg viewBox="0 0 48 58" fill="none" stroke="currentColor" strokeWidth="0.9">
          <circle cx="24" cy="29" r="15" />
          <ellipse cx="24" cy="29" rx="6.5" ry="15" />
          <ellipse cx="24" cy="29" rx="15" ry="5.5" />
          <ellipse cx="24" cy="29" rx="19.5" ry="8" transform="rotate(-53 24 29)" />
        </svg>
      );
    case "techfest":
      return (
        <svg viewBox="0 0 48 58" fill="none" stroke="currentColor" strokeWidth="0.9">
          <path d="M21 45V16c0-6 3-12 5-14 3 3 5 8 5 14v29M7 52V10h8v42M35 50V27h6v23M3 54h42" />
        </svg>
      );
    case "retail-analytics":
      return (
        <svg viewBox="0 0 48 58" fill="none" stroke="currentColor" strokeWidth="0.9">
          <path d="M4 52h40M7 48V14h8v34m18 0V14h8v34M10 10l14-7 14 7M19 35V25h10v10M24 30v20" />
          <circle cx="24" cy="30" r="2.5" />
        </svg>
      );
    case "statistical-eda":
    default:
      return (
        <svg viewBox="0 0 48 58" fill="none" stroke="currentColor" strokeWidth="0.9">
          <path d="M6 50V14h8v36M34 50V7h8v43M14 16h21M3 52h42" />
          <circle cx="24" cy="21" r="8" />
          <ellipse cx="24" cy="21" rx="3" ry="8" transform="rotate(30 24 21)" />
        </svg>
      );
  }
}
