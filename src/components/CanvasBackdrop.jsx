import React, { useEffect, useRef } from "react";

/**
 * Colorful Awwwards Particle-Ribbon & Kinetic Sparkle Canvas
 * Blends flowing harmonic pastel-neon ribbons, rainbow star-sparkles following
 * mouse velocity, and soft orbital shimmer without any dark cyber clutter.
 */
export default function CanvasBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, tx: width / 2, ty: height / 2, active: false };
    const sparkles = [];
    let scrollY = window.scrollY;

    const sparklePalette = ["#ff5ca8", "#ff9666", "#facc15", "#c084fc", "#5eead4", "#f9a8d4"];

    const motes = Array.from({ length: 85 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 1.2 + Math.random() * 2.2,
      vx: (Math.random() - 0.5) * 0.45,
      vy: -0.15 - Math.random() * 0.45,
      color: sparklePalette[i % sparklePalette.length],
      phase: Math.random() * Math.PI * 2
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onScroll = () => {
      scrollY = window.scrollY;
    };

    const onMouseMove = (e) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      mouse.active = true;
      for (let i = 0; i < 2; i++) {
        sparkles.push({
          x: e.clientX + (Math.random() - 0.5) * 14,
          y: e.clientY + (Math.random() - 0.5) * 14,
          vx: (Math.random() - 0.5) * 2.4,
          vy: (Math.random() - 0.5) * 2.4 - 0.7,
          life: 1,
          decay: 0.024 + Math.random() * 0.02,
          size: 2.5 + Math.random() * 3.5,
          color: sparklePalette[Math.floor(Math.random() * sparklePalette.length)],
          isStar: Math.random() > 0.45
        });
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove);

    const drawFourPointStar = (x, y, radius, color, alpha) => {
      ctx.save();
      ctx.globalAlpha = alpha;
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      ctx.beginPath();
      for (let i = 0; i < 8; i++) {
        const r = i % 2 === 0 ? radius : radius * 0.35;
        const a = (i * Math.PI) / 4;
        const px = x + Math.cos(a) * r;
        const py = y + Math.sin(a) * r;
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      ctx.restore();
    };

    let raf;
    const render = (now) => {
      raf = requestAnimationFrame(render);
      const t = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.tx - mouse.x) * 0.08;
      mouse.y += (mouse.ty - mouse.y) * 0.08;

      // Flowing Iridescent Wave Ribbons reactive to scroll + pointer
      const ribbonColors = [
        "rgba(255, 92, 168, 0.085)",
        "rgba(255, 143, 92, 0.075)",
        "rgba(192, 132, 252, 0.075)"
      ];
      for (let r = 0; r < 3; r++) {
        ctx.beginPath();
        const baseY = height * (0.24 + r * 0.25);
        for (let x = 0; x <= width; x += 24) {
          const ptrInfluence = mouse.active ? Math.sin((x - mouse.x) * 0.005) * 14 : 0;
          const y =
            baseY +
            Math.sin(x * 0.0036 + t * (0.55 + r * 0.14) + scrollY * 0.002) * 44 +
            Math.cos(x * 0.002 - t * 0.35 + r) * 24 +
            ptrInfluence;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = ribbonColors[r];
        ctx.lineWidth = 1.6;
        ctx.stroke();
      }

      // Soft Colorful Pointer Aura
      if (mouse.active) {
        const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260);
        glow.addColorStop(0, "rgba(255, 92, 168, 0.09)");
        glow.addColorStop(0.5, "rgba(192, 132, 252, 0.045)");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      // Floating rising luminous bokeh motes
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx + Math.sin(t + m.phase) * 0.25;
        m.y += m.vy;
        if (m.y < -15) {
          m.y = height + 15;
          m.x = Math.random() * width;
        }
        if (m.x < -15) m.x = width + 15;
        if (m.x > width + 15) m.x = -15;

        const alpha = 0.25 + 0.25 * Math.sin(t * 1.8 + m.phase);
        ctx.save();
        ctx.globalAlpha = Math.max(0.12, alpha);
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }

      // Interactive cursor star-sparks
      for (let i = sparkles.length - 1; i >= 0; i--) {
        const sp = sparkles[i];
        sp.x += sp.vx;
        sp.y += sp.vy;
        sp.life -= sp.decay;
        if (sp.life <= 0) {
          sparkles.splice(i, 1);
          continue;
        }
        if (sp.isStar) {
          drawFourPointStar(sp.x, sp.y, sp.size * (0.6 + sp.life), sp.color, sp.life * 0.85);
        } else {
          ctx.save();
          ctx.globalAlpha = sp.life * 0.8;
          ctx.fillStyle = sp.color;
          ctx.shadowColor = sp.color;
          ctx.shadowBlur = 10;
          ctx.beginPath();
          ctx.arc(sp.x, sp.y, sp.size * 0.55 * sp.life, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        }
      }
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen pointer-events-none z-10"
    />
  );
}
