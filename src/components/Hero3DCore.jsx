import React, { useEffect, useRef } from "react";

/**
 * 60fps 3D Wireframe Icosahedron & Orbiting Energy Rings rendered on HTML5 Canvas
 * with interactive pointer-driven rotation.
 */
export default function Hero3DCore() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const size = 280;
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
    let angleY = 0.2;
    let targetVelX = 0.008;
    let targetVelY = 0.012;

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 0.035;
      const ny = (e.clientY / window.innerHeight - 0.5) * 0.035;
      targetVelY = 0.009 + nx;
      targetVelX = 0.006 + ny;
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

      // Ambient holographic rings
      for (let r = 0; r < 2; r++) {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(time * 0.0005 * (r === 0 ? 1 : -1.4));
        ctx.scale(1, 0.36);
        ctx.strokeStyle = r === 0 ? "rgba(56, 189, 248, 0.32)" : "rgba(236, 72, 153, 0.26)";
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.arc(0, 0, 122 - r * 14, 0, Math.PI * 2);
        ctx.stroke();
        ctx.restore();
      }

      const cosX = Math.cos(angleX);
      const sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY);
      const sinY = Math.sin(angleY);

      const projected = vertices.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        const scale = 2.6 / (2.6 - z2 * 0.65);
        return {
          x: cx + x1 * radius * scale,
          y: cy + y2 * radius * scale,
          z: z2
        };
      });

      // Edges
      edges.forEach(([a, b]) => {
        const pa = projected[a];
        const pb = projected[b];
        const depthAlpha = Math.max(0.18, Math.min(0.95, (pa.z + pb.z + 2) / 3.5));
        const grad = ctx.createLinearGradient(pa.x, pa.y, pb.x, pb.y);
        grad.addColorStop(0, `rgba(56, 189, 248, ${depthAlpha})`);
        grad.addColorStop(1, `rgba(168, 85, 247, ${depthAlpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      });

      // Glowing vertices
      projected.forEach((p) => {
        const alpha = Math.max(0.25, Math.min(1, (p.z + 1.2) / 2.2));
        ctx.fillStyle = `rgba(236, 72, 153, ${alpha})`;
        ctx.shadowColor = "rgba(56, 189, 248, 0.9)";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.8, 0, Math.PI * 2);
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

  return <canvas ref={canvasRef} className="w-[240px] h-[240px] sm:w-[280px] sm:h-[280px] mx-auto" />;
}

