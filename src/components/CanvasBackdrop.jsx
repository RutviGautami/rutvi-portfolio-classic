import React, { useEffect, useRef } from "react";

export default function CanvasBackdrop() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width / 2, y: height / 2, active: false };
    const trail = [];

    // 3D Starfield with Z-depth warp + constellation links
    const stars = Array.from({ length: 85 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      r: Math.random() * 1.5 + 0.6
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      for (let i = 0; i < 2; i++) {
        trail.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 2.1,
          vy: (Math.random() - 0.5) * 2.1 - 0.6,
          life: 1,
          decay: 0.025 + Math.random() * 0.02,
          size: 2.4 + Math.random() * 2.6,
          hue: (e.clientX * 0.25 + e.clientY * 0.15) % 360
        });
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove);

    let raf;
    const render = () => {
      raf = requestAnimationFrame(render);
      ctx.clearRect(0, 0, width, height);

      // Interactive pointer spotlight glow
      if (mouse.active) {
        const spot = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 260);
        spot.addColorStop(0, "rgba(56, 189, 248, 0.09)");
        spot.addColorStop(0.5, "rgba(168, 85, 247, 0.04)");
        spot.addColorStop(1, "transparent");
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        s.x += s.vx * s.z;
        s.y += s.vy * s.z;

        // Subtle magnetic repulsion near cursor
        if (mouse.active) {
          const dx = s.x - mouse.x;
          const dy = s.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 110 && dist > 1) {
            s.x += (dx / dist) * 0.9;
            s.y += (dy / dist) * 0.9;
          }
          if (dist < 165) {
            ctx.strokeStyle = `rgba(56, 189, 248, ${(1 - dist / 165) * 0.32})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        if (s.x < 0) s.x = width;
        if (s.x > width) s.x = 0;
        if (s.y < 0) s.y = height;
        if (s.y > height) s.y = 0;

        ctx.fillStyle = `rgba(186, 230, 253, ${0.22 + s.z * 0.22})`;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r * (0.7 + s.z * 0.25), 0, Math.PI * 2);
        ctx.fill();
      }

      // Inter-star constellation links
      for (let i = 0; i < stars.length; i++) {
        for (let j = i + 1; j < stars.length; j++) {
          const d = Math.hypot(stars[i].x - stars[j].x, stars[i].y - stars[j].y);
          if (d < 95) {
            ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - d / 95) * 0.11})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(stars[i].x, stars[i].y);
            ctx.lineTo(stars[j].x, stars[j].y);
            ctx.stroke();
          }
        }
      }

      // Draw glowing cursor trail particles
      for (let i = trail.length - 1; i >= 0; i--) {
        const p = trail[i];
        p.x += p.vx;
        p.y += p.vy;
        p.life -= p.decay;
        if (p.life <= 0) {
          trail.splice(i, 1);
          continue;
        }
        ctx.save();
        ctx.globalAlpha = p.life * 0.75;
        ctx.fillStyle = `hsl(${p.hue}, 95%, 65%)`;
        ctx.shadowColor = `hsl(${p.hue}, 95%, 65%)`;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    render();
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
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
