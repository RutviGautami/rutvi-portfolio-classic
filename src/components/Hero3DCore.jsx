import React, { useEffect, useRef } from "react";

/**
 * Aetherial Celestial Astrolabe & Gold-Prism Core rendered at 60fps.
 * Features sculpted orbital rings, pearl-gold star vertices, and smooth cursor inertia.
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

    let angleX = 0.35;
    let angleY = 0.25;
    let targetVelX = 0.004;
    let targetVelY = 0.007;

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 0.024;
      const ny = (e.clientY / window.innerHeight - 0.5) * 0.024;
      targetVelY = 0.006 + nx;
      targetVelX = 0.004 + ny;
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
      const radius = 92;

      // Soft warm celestial halo
      const halo = ctx.createRadialGradient(cx, cy, 4, cx, cy, 130);
      halo.addColorStop(0, "rgba(244, 197, 106, 0.16)");
      halo.addColorStop(0.55, "rgba(167, 139, 250, 0.07)");
      halo.addColorStop(1, "transparent");
      ctx.fillStyle = halo;
      ctx.beginPath();
      ctx.arc(cx, cy, 130, 0, Math.PI * 2);
      ctx.fill();

      // Delicate Astrolabe Elliptical Orbits
      const rings = [
        { rot: time * 0.00038, ry: 0.34, rad: 146, col: "rgba(244, 197, 106, 0.35)", bead: "#f4c56a", speed: 0.0014 },
        { rot: -time * 0.00046 + 0.9, ry: 0.38, rad: 132, col: "rgba(196, 181, 253, 0.28)", bead: "#c4b5fd", speed: -0.0018 },
        { rot: time * 0.0003 + 2.0, ry: 0.30, rad: 116, col: "rgba(244, 114, 182, 0.24)", bead: "#f9a8d4", speed: 0.0021 }
      ];

      rings.forEach((rg) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rg.rot);
        ctx.scale(1, rg.ry);
        ctx.strokeStyle = rg.col;
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.arc(0, 0, rg.rad, 0, Math.PI * 2);
        ctx.stroke();

        const bAngle = time * rg.speed;
        ctx.fillStyle = rg.bead;
        ctx.shadowColor = rg.bead;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(Math.cos(bAngle) * rg.rad, Math.sin(bAngle) * rg.rad, 3.8, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Project sculptural icosahedron
      const cosX = Math.cos(angleX), sinX = Math.sin(angleX);
      const cosY = Math.cos(angleY), sinY = Math.sin(angleY);

      const projected = vertices.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        const scale = 2.8 / (2.8 - z2 * 0.6);
        return { x: cx + x1 * radius * scale, y: cy + y2 * radius * scale, z: z2 };
      });

      edges.forEach(([a, b]) => {
        const pa = projected[a], pb = projected[b];
        const depthAlpha = Math.max(0.18, Math.min(0.9, (pa.z + pb.z + 2) / 3.4));
        const grad = ctx.createLinearGradient(pa.x, pa.y, pb.x, pb.y);
        grad.addColorStop(0, `rgba(244, 197, 106, ${depthAlpha})`);
        grad.addColorStop(1, `rgba(196, 181, 253, ${depthAlpha * 0.85})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.4;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      });

      projected.forEach((p) => {
        const alpha = Math.max(0.28, Math.min(1, (p.z + 1.2) / 2.2));
        ctx.fillStyle = `rgba(254, 243, 199, ${alpha})`;
        ctx.shadowColor = "rgba(244, 197, 106, 0.9)";
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.6, 0, Math.PI * 2);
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

  return <canvas ref={canvasRef} className="w-[270px] h-[270px] sm:w-[330px] sm:h-[330px] mx-auto" />;
}
