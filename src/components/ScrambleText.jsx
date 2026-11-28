import React, { useEffect, useState } from "react";

const CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789@#$%&*";

export default function ScrambleText({ text, triggerOnMount = false, className = "" }) {
  const [display, setDisplay] = useState(text);

  const scramble = () => {
    let iteration = 0;
    const interval = setInterval(() => {
      setDisplay(
        text
          .split("")
          .map((ch, idx) => {
            if (ch === " ") return " ";
            if (idx < iteration) return text[idx];
            return CHARS[Math.floor(Math.random() * CHARS.length)];
          })
          .join("")
      );
      iteration += 0.6;
      if (iteration >= text.length) {
        clearInterval(interval);
        setDisplay(text);
      }
    }, 24);
  };

  useEffect(() => {
    if (triggerOnMount) {
      const t = setTimeout(scramble, 1300);
      return () => clearTimeout(t);
    }
  }, [triggerOnMount, text]);

  return (
    <span onMouseEnter={scramble} className={className}>
      {display}
    </span>
  );
}

