import React, { useEffect, useRef } from "react";

/**
 * Aetherial Silk-Silk Particle Ribbon & Celestial Orbit Canvas
 * Fluid organic particle field inspired by monumental exhibition sites (techfest.org):
 * no cyberpunk grids or scanlines — just flowing luminous dust, smooth vortex drift,
 * and silk-ribbon wave arcs that respond subtly to scroll depth and cursor movement.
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
    let scrollFactor = 0;

    // 110 Luminous Aether Motes in champagne gold, pearl ivory, and soft violet
    const palette = [
      "rgba(244, 197, 106,", // warm champagne gold
      "rgba(248, 244, 236,", // pearl ivory
      "rgba(196, 181, 253,"  // ethereal violet
    ];

    const motes = Array.from({ length: 110 }, (_, idx) => {
      const radius = 60 + Math.random() * Math.max(width, height) * 0.58;
      const angle = Math.random() * Math.PI * 2;
      return {
        angle,
        radius,
        angularVel: (0.00035 + Math.random() * 0.00075) * (idx % 2 === 0 ? 1 : -0.65),
        size: 0.9 + Math.random() * 1.9,
        alpha: 0.16 + Math.random() * 0.52,
        color: palette[idx % palette.length],
        wobblePhase: Math.random() * Math.PI * 2,
        wobbleAmp: 6 + Math.random() * 18
      };
    });

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onScroll = () => {
      scrollFactor = window.scrollY * 0.0006;
    };

    const onMouseMove = (e) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      mouse.active = true;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove);

    let raf;
    const render = (now) => {
      raf = requestAnimationFrame(render);
      const t = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      // Eased pointer following
      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      const cx = width * 0.5 + (mouse.x - width * 0.5) * 0.05;
      const cy = height * 0.46 + (mouse.y - height * 0.5) * 0.04;

      // Subtle Silk-Ribbon Harmonic Waves flowing across background
      for (let w = 0; w < 3; w++) {
        ctx.beginPath();
        const baseY = height * (0.28 + w * 0.22);
        for (let x = 0; x <= width; x += 28) {
          const offset =
            Math.sin(x * 0.0032 + t * (0.35 + w * 0.08) + scrollFactor * (w + 1)) * 42 +
            Math.cos(x * 0.0018 - t * 0.22 + w) * 24;
          const y = baseY + offset;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle =
          w === 1 ? "rgba(244, 197, 106, 0.055)" : "rgba(196, 181, 253, 0.045)";
        ctx.lineWidth = 1;
        ctx.stroke();
      }

      // Soft radial celestial cursor light
      if (mouse.active) {
        const spot = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 320);
        spot.addColorStop(0, "rgba(244, 197, 106, 0.065)");
        spot.addColorStop(0.55, "rgba(167, 139, 250, 0.03)");
        spot.addColorStop(1, "transparent");
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

      // Orbiting luminous aether dust motes
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.angle += m.angularVel;
        const r = m.radius + Math.sin(t * 0.6 + m.wobblePhase) * m.wobbleAmp;
        let px = cx + Math.cos(m.angle + scrollFactor * 0.5) * r;
        let py = cy + Math.sin(m.angle + scrollFactor * 0.5) * r * 0.62;

        // Gentle pointer attraction halo
        if (mouse.active) {
          const dx = mouse.x - px;
          const dy = mouse.y - py;
          const dist = Math.hypot(dx, dy);
          if (dist < 170) {
            const pull = (1 - dist / 170) * 14;
            px += (dx / dist) * pull;
            py += (dy / dist) * pull;
          }
        }

        ctx.fillStyle = `${m.color}${m.alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, m.size, 0, Math.PI * 2);
        ctx.fill();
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
