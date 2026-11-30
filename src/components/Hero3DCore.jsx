import React, { useEffect, useRef } from "react";

/**
 * 60fps Iridescent 3D Sculptural Rose-Ribbon & Torus-Knot Field
 * Replaces wireframe polyhedrons with an organic flowing 3D parametric silk sculpture
 * that morphs gently over time and tilts fluidly with pointer movement.
 */
export default function Hero3DCore() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const size = 340;
    canvas.width = size;
    canvas.height = size;

    const POINTS = 320;
    let rotX = 0.45;
    let rotY = 0.2;
    let targetTiltX = 0;
    let targetTiltY = 0;
    let hovered = false;

    const onMouseMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      const inside =
        e.clientX >= rect.left &&
        e.clientX <= rect.right &&
        e.clientY >= rect.top &&
        e.clientY <= rect.bottom;
      hovered = inside;
      targetTiltY = (e.clientX / window.innerWidth - 0.5) * 1.4;
      targetTiltX = (e.clientY / window.innerHeight - 0.5) * 1.1;
    };
    window.addEventListener("mousemove", onMouseMove);

    // Parametric hues cycling vibrant magenta -> coral -> honey -> lavender -> mint
    const getColor = (frac, depthAlpha) => {
      const hue = (325 + frac * 195) % 360;
      const sat = hovered ? 96 : 90;
      const light = 64 + depthAlpha * 16;
      return `hsla(${hue}, ${sat}%, ${light}%, ${depthAlpha})`;
    };

    let raf;
    const render = (timeMs) => {
      raf = requestAnimationFrame(render);
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, size, size);

      rotY += 0.0065 + (targetTiltY * 0.03);
      rotX += (0.45 + targetTiltX * 0.6 - rotX) * 0.05;

      const cx = size / 2;
      const cy = size / 2;

      // Soft vibrant ambient bloom behind the 3D silk sculpture
      const aura = ctx.createRadialGradient(cx, cy, 8, cx, cy, 145);
      aura.addColorStop(0, "rgba(255, 77, 166, 0.26)");
      aura.addColorStop(0.42, "rgba(255, 143, 92, 0.14)");
      aura.addColorStop(0.74, "rgba(192, 132, 252, 0.12)");
      aura.addColorStop(1, "transparent");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, 145, 0, Math.PI * 2);
      ctx.fill();

      // Smooth morph factor between 3D Trefoil Silk Knot & 5-Petal Rose Ribbon Surface
      const morph = 0.5 + 0.5 * Math.sin(t * 0.55);
      const scaleFactor = hovered ? 32 : 29;

      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);

      const projected = [];
      for (let i = 0; i < POINTS; i++) {
        const u = (i / POINTS) * Math.PI * 2;
        const phase = t * 0.8;

        // Shape A: Flowing 3D Trefoil Knot
        const ax = Math.sin(u) + 2 * Math.sin(2 * u);
        const ay = Math.cos(u) - 2 * Math.cos(2 * u);
        const az = -Math.sin(3 * u);

        // Shape B: Sculptural 3D Botanical Rose-Wave Ribbon
        const petalR = 1.65 + 1.15 * Math.cos(5 * u + phase);
        const bx = petalR * Math.cos(u);
        const by = petalR * Math.sin(u);
        const bz = 1.25 * Math.sin(5 * u - phase * 0.6);

        // Blend smoothly between Shape A and Shape B
        const px = ax * (1 - morph) + bx * morph;
        const py = ay * (1 - morph) + by * morph;
        const pz = az * (1 - morph) + bz * morph;

        // 3D rotation
        const x1 = px * cosY - pz * sinY;
        const z1 = px * sinY + pz * cosY;
        const y2 = py * cosX - z1 * sinX;
        const z2 = py * sinX + z1 * cosX;

        const persp = 4.6 / (4.6 - z2 * 0.72);
        projected.push({
          x: cx + x1 * scaleFactor * persp,
          y: cy + y2 * scaleFactor * persp,
          z: z2,
          frac: i / POINTS,
          persp
        });
      }

      // Draw multi-layered silk strands curving cleanly around the closed loop
      for (let strand = 0; strand < 3; strand++) {
        const offsetScale = 1 + (strand - 1) * 0.08;
        ctx.beginPath();
        for (let i = 0; i <= POINTS; i++) {
          const p = projected[i % POINTS];
          const sx = cx + (p.x - cx) * offsetScale;
          const sy = cy + (p.y - cy) * offsetScale;
          if (i === 0) ctx.moveTo(sx, sy);
          else ctx.lineTo(sx, sy);
        }
        const strandGrad = ctx.createLinearGradient(40, 40, size - 40, size - 40);
        strandGrad.addColorStop(0, strand === 1 ? "rgba(255, 77, 166, 0.7)" : "rgba(255, 143, 92, 0.3)");
        strandGrad.addColorStop(0.5, strand === 1 ? "rgba(255, 162, 107, 0.72)" : "rgba(232, 121, 249, 0.35)");
        strandGrad.addColorStop(1, strand === 1 ? "rgba(192, 132, 252, 0.7)" : "rgba(94, 234, 212, 0.3)");
        ctx.strokeStyle = strandGrad;
        ctx.lineWidth = strand === 1 ? 2.4 : 1.1;
        ctx.stroke();
      }

      // Sort by depth (painter's algorithm) so closer luminous pearls shine over deep violet ones
      const sorted = [...projected].sort((a, b) => a.z - b.z);
      for (let i = 0; i < sorted.length; i++) {
        const p = sorted[i];
        const depthNorm = Math.max(0.18, Math.min(0.98, (p.z + 2.2) / 4.2));
        const dotR = (1.1 + depthNorm * 2.2) * (hovered ? 1.12 : 1);

        ctx.fillStyle = getColor(p.frac, depthNorm);
        if (depthNorm > 0.62) {
          ctx.shadowColor = "rgba(255, 92, 168, 0.85)";
          ctx.shadowBlur = 10;
        } else {
          ctx.shadowBlur = 0;
        }
        ctx.beginPath();
        ctx.arc(p.x, p.y, dotR, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.shadowBlur = 0;
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="w-[260px] h-[260px] sm:w-[320px] sm:h-[320px] mx-auto cursor-pointer"
      title="Move cursor to tilt 3D sculptural silk knot"
    />
  );
}
