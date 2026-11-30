import React, { useEffect, useRef } from "react";

/**
 * Spatial Architectural Void & Shifting Perspective Room Canvas
 * Creates nested receding doorway frames reacting softly to mouse coordinates
 * alongside drifting cosmic particles to evoke infinite architectural depth.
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
    const palette = ["#ff5ca8", "#ff8f5c", "#c084fc", "#5eead4", "#f8f4ec"];

    const motes = Array.from({ length: 80 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      z: 0.4 + Math.random() * 1.4,
      r: 0.9 + Math.random() * 1.8,
      vx: (Math.random() - 0.5) * 0.25,
      vy: -0.1 - Math.random() * 0.3,
      color: palette[i % palette.length],
      phase: Math.random() * Math.PI * 2
    }));

    const onResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    const onMouseMove = (e) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
      mouse.active = true;
    };

    window.addEventListener("resize", onResize);
    window.addEventListener("mousemove", onMouseMove);

    let raf;
    const render = (now) => {
      raf = requestAnimationFrame(render);
      const t = now * 0.001;
      ctx.clearRect(0, 0, width, height);

      mouse.x += (mouse.tx - mouse.x) * 0.06;
      mouse.y += (mouse.ty - mouse.y) * 0.06;

      const ox = (mouse.x - width * 0.5) * 0.06;
      const oy = (mouse.y - height * 0.5) * 0.05;

      // Receding Architectural Portal Frames (Perspective Corridor Illusion)
      const frames = 6;
      for (let f = 1; f <= frames; f++) {
        const depth = (f + ((t * 0.18) % 1)) / frames;
        const scale = 0.22 + depth * 0.92;
        const fw = width * scale;
        const fh = height * scale;
        const fx = width * 0.5 - fw * 0.5 - ox * (1 - depth) * 2.4;
        const fy = height * 0.5 - fh * 0.5 - oy * (1 - depth) * 2.4;
        const alpha = Math.sin(depth * Math.PI) * 0.11;

        ctx.strokeStyle =
          f % 2 === 0 ? `rgba(255, 92, 168, ${alpha})` : `rgba(192, 132, 252, ${alpha})`;
        ctx.lineWidth = 1;
        ctx.strokeRect(fx, fy, fw, fh);
      }

      // Soft radial spotlight tracking pointer
      if (mouse.active) {
        const glow = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 300);
        glow.addColorStop(0, "rgba(255, 92, 168, 0.08)");
        glow.addColorStop(0.5, "rgba(168, 85, 247, 0.04)");
        glow.addColorStop(1, "transparent");
        ctx.fillStyle = glow;
        ctx.fillRect(0, 0, width, height);
      }

      // Drifting spatial dust motes
      for (let i = 0; i < motes.length; i++) {
        const m = motes[i];
        m.x += m.vx + Math.sin(t * 0.7 + m.phase) * 0.18;
        m.y += m.vy * m.z;
        if (m.y < -15) {
          m.y = height + 15;
          m.x = Math.random() * width;
        }
        if (m.x < -15) m.x = width + 15;
        if (m.x > width + 15) m.x = -15;

        const px = m.x - ox * m.z * 0.6;
        const py = m.y - oy * m.z * 0.6;
        const alpha = 0.2 + 0.25 * Math.sin(t * 1.4 + m.phase);
        ctx.save();
        ctx.globalAlpha = Math.max(0.1, alpha);
        ctx.fillStyle = m.color;
        ctx.beginPath();
        ctx.arc(px, py, m.r, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      }
    };

    raf = requestAnimationFrame(render);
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
