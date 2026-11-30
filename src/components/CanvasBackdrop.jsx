import React, { useEffect, useRef } from "react";

/**
 * High-FPS Cyber Warp Starfield + Horizon Perspective Grid + Constellation Network
 * Accelerates star streaks proportionally to scroll velocity (Techfest warp feel).
 */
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
    let lastScrollY = window.scrollY;
    let warpBoost = 0;

    // 3D Starfield with Z-depth radial warp
    const STAR_COUNT = 120;
    const createStar = () => ({
      x: (Math.random() - 0.5) * width * 1.4,
      y: (Math.random() - 0.5) * height * 1.4,
      z: Math.random() * width + 120,
      r: Math.random() * 1.5 + 0.7,
      hue: Math.random() > 0.35 ? 192 : 285
    });
    const stars = Array.from({ length: STAR_COUNT }, createStar);

    // Floating constellation nodes for screen-space triangulation
    const nodes = Array.from({ length: 42 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.45,
      vy: (Math.random() - 0.5) * 0.45
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onScroll = () => {
      const dy = Math.abs(window.scrollY - lastScrollY);
      lastScrollY = window.scrollY;
      warpBoost = Math.min(24, warpBoost + dy * 0.14);
    };

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
      for (let i = 0; i < 2; i++) {
        trail.push({
          x: e.clientX,
          y: e.clientY,
          vx: (Math.random() - 0.5) * 2.2,
          vy: (Math.random() - 0.5) * 2.2 - 0.5,
          life: 1,
          decay: 0.028 + Math.random() * 0.02,
          size: 2.2 + Math.random() * 2.5,
          hue: (e.clientX * 0.25 + e.clientY * 0.18) % 360
        });
      }
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("mousemove", onMouseMove);

    let raf;
    let frameTime = 0;
    const render = (now) => {
      raf = requestAnimationFrame(render);
      frameTime = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      warpBoost *= 0.92;
      const baseSpeed = 1.6 + warpBoost;
      const cx = width / 2 + (mouse.active ? (mouse.x - width / 2) * 0.04 : 0);
      const cy = height / 2 + (mouse.active ? (mouse.y - height / 2) * 0.04 : 0);

      // Perspective Synth-Cyber Horizon Grid at lower 28% of viewport
      const horizonY = height * 0.72;
      ctx.save();
      ctx.beginPath();
      ctx.rect(0, horizonY, width, height - horizonY);
      ctx.clip();

      const cols = 14;
      for (let i = -cols; i <= cols; i++) {
        const topX = cx + i * 38;
        const botX = cx + i * 165;
        ctx.strokeStyle = "rgba(34, 211, 238, 0.09)";
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(topX, horizonY);
        ctx.lineTo(botX, height + 20);
        ctx.stroke();
      }
      const gridLines = 7;
      for (let r = 0; r < gridLines; r++) {
        const progress = ((r / gridLines) + (frameTime * 0.14)) % 1;
        const yPos = horizonY + Math.pow(progress, 1.9) * (height - horizonY);
        ctx.strokeStyle = `rgba(168, 85, 247, ${0.04 + progress * 0.11})`;
        ctx.beginPath();
        ctx.moveTo(0, yPos);
        ctx.lineTo(width, yPos);
        ctx.stroke();
      }
      ctx.restore();

      // Interactive pointer spotlight glow
      if (mouse.active) {
        const spot = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 280);
        spot.addColorStop(0, "rgba(34, 211, 238, 0.10)");
        spot.addColorStop(0.5, "rgba(168, 85, 247, 0.045)");
        spot.addColorStop(1, "transparent");
        ctx.fillStyle = spot;
        ctx.fillRect(0, 0, width, height);
      }

      // 3D Warp Stars with velocity streak
      for (let i = 0; i < stars.length; i++) {
        const s = stars[i];
        const prevZ = s.z + baseSpeed * 2.5;
        s.z -= baseSpeed;
        if (s.z <= 12) {
          Object.assign(s, createStar());
          s.z = width;
          continue;
        }

        const k = 320 / s.z;
        const pk = 320 / prevZ;
        const sx = cx + s.x * k;
        const sy = cy + s.y * k;
        const px = cx + s.x * pk;
        const py = cy + s.y * pk;

        if (sx < -40 || sx > width + 40 || sy < -40 || sy > height + 40) continue;
        const alpha = Math.min(0.9, (1 - s.z / (width + 120)) * 0.95);
        ctx.strokeStyle = `hsla(${s.hue}, 92%, 72%, ${alpha})`;
        ctx.lineWidth = Math.max(0.8, s.r * k * 0.6);
        ctx.beginPath();
        ctx.moveTo(px, py);
        ctx.lineTo(sx, sy);
        ctx.stroke();
      }

      // Screen-space constellation links reacting to cursor
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i];
        n.x += n.vx;
        n.y += n.vy;
        if (n.x < 0 || n.x > width) n.vx *= -1;
        if (n.y < 0 || n.y > height) n.vy *= -1;

        if (mouse.active) {
          const dMouse = Math.hypot(n.x - mouse.x, n.y - mouse.y);
          if (dMouse < 185) {
            ctx.strokeStyle = `rgba(34, 211, 238, ${(1 - dMouse / 185) * 0.35})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }

        for (let j = i + 1; j < nodes.length; j++) {
          const d = Math.hypot(n.x - nodes[j].x, n.y - nodes[j].y);
          if (d < 115) {
            ctx.strokeStyle = `rgba(148, 163, 184, ${(1 - d / 115) * 0.12})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(n.x, n.y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      // Plasma cursor particle trail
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
        ctx.globalAlpha = p.life * 0.78;
        ctx.fillStyle = `hsl(${p.hue}, 95%, 65%)`;
        ctx.shadowColor = `hsl(${p.hue}, 95%, 65%)`;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size * p.life, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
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
