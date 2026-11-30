import React, { useEffect, useRef } from "react";

/**
 * 60fps Prismatic Jewel & Kaleidoscopic Lissajous Orbit Core
 * Interactive rainbow-rose/coral/orchid 3D wireframe polyhedron surrounded by
 * petal-like spirograph orbits that respond cleanly to pointer movement.
 */
export default function Hero3DCore() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const size = 320;
    canvas.width = size;
    canvas.height = size;

    const phi = (1 + Math.sqrt(5)) / 2;
    const rawVertices = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];

    const vertices = rawVertices.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });

    const edges = [];
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const d = Math.hypot(
          vertices[i][0] - vertices[j][0],
          vertices[i][1] - vertices[j][1],
          vertices[i][2] - vertices[j][2]
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    let angleX = 0.4;
    let angleY = 0.25;
    let targetVelX = 0.0055;
    let targetVelY = 0.009;

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 0.032;
      const ny = (e.clientY / window.innerHeight - 0.5) * 0.032;
      targetVelY = 0.008 + nx;
      targetVelX = 0.005 + ny;
    };
    window.addEventListener("mousemove", onMouseMove);

    let raf;
    const render = (time) => {
      raf = requestAnimationFrame(render);
      ctx.clearRect(0, 0, size, size);

      angleX += targetVelX;
      angleY += targetVelY;

      const cx = size / 2;
      const cy = size / 2;
      const radius = 84;

      // Colorful floral-rose & orchid aura
      const aura = ctx.createRadialGradient(cx, cy, 4, cx, cy, 130);
      aura.addColorStop(0, "rgba(255, 92, 168, 0.26)");
      aura.addColorStop(0.45, "rgba(192, 132, 252, 0.14)");
      aura.addColorStop(0.75, "rgba(255, 143, 92, 0.08)");
      aura.addColorStop(1, "transparent");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, 130, 0, Math.PI * 2);
      ctx.fill();

      // Kaleidoscopic rose-petal harmonic orbit rings
      const petalColors = [
        { rot: time * 0.0005, rx: 136, ry: 0.36, col: "rgba(255, 92, 168, 0.48)", bead: "#ff5ca8", speed: 0.0022 },
        { rot: -time * 0.0006 + 1.04, rx: 124, ry: 0.36, col: "rgba(255, 143, 92, 0.44)", bead: "#ff8f5c", speed: -0.0025 },
        { rot: time * 0.00045 + 2.09, rx: 112, ry: 0.36, col: "rgba(192, 132, 252, 0.45)", bead: "#c084fc", speed: 0.0028 }
      ];

      petalColors.forEach((rg) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rg.rot);
        ctx.scale(1, rg.ry);
        ctx.strokeStyle = rg.col;
        ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.arc(0, 0, rg.rx, 0, Math.PI * 2);
        ctx.stroke();

        const bA = time * rg.speed;
        ctx.fillStyle = rg.bead;
        ctx.shadowColor = rg.bead;
        ctx.shadowBlur = 12;
        ctx.beginPath();
        ctx.arc(Math.cos(bA) * rg.rx, Math.sin(bA) * rg.rx, 4.2, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      const cosX = Math.cos(angleX), sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY), sinY = Math.sin(angleY);

      const projected = vertices.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        const scale = 2.7 / (2.7 - z2 * 0.62);
        return { x: cx + x1 * radius * scale, y: cy + y2 * radius * scale, z: z2 };
      });

      edges.forEach(([a, b]) => {
        const pa = projected[a], pb = projected[b];
        const depthAlpha = Math.max(0.24, Math.min(0.96, (pa.z + pb.z + 2) / 3.3));
        const grad = ctx.createLinearGradient(pa.x, pa.y, pb.x, pb.y);
        grad.addColorStop(0, `rgba(255, 92, 168, ${depthAlpha})`);
        grad.addColorStop(0.5, `rgba(255, 162, 107, ${depthAlpha})`);
        grad.addColorStop(1, `rgba(192, 132, 252, ${depthAlpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.75;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      });

      projected.forEach((p, idx) => {
        const alpha = Math.max(0.35, Math.min(1, (p.z + 1.2) / 2.2));
        const dotColor = idx % 2 === 0 ? `rgba(255, 224, 240, ${alpha})` : `rgba(255, 162, 107, ${alpha})`;
        ctx.fillStyle = dotColor;
        ctx.shadowColor = "rgba(255, 92, 168, 0.95)";
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.9, 0, Math.PI * 2);
        ctx.fill();
        ctx.shadowBlur = 0;
      });
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("mousemove", onMouseMove);
    };
  }, []);

  return <canvas ref={canvasRef} className="w-[260px] h-[260px] sm:w-[310px] sm:h-[310px] mx-auto" />;
}
