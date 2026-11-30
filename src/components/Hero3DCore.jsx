import React, { useEffect, useRef } from "react";

/**
 * 60fps Dual Nested 3D Gyroscope Core:
 * Outer Icosahedron + Counter-Rotating Inner Octahedron + 3 Orbital Energy Rings
 * with HUD calibration reticle ticks and pointer-driven inertia.
 */
export default function Hero3DCore() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    const size = 300;
    canvas.width = size;
    canvas.height = size;

    // Outer Icosahedron vertices
    const phi = (1 + Math.sqrt(5)) / 2;
    const rawIco = [
      [-1, phi, 0], [1, phi, 0], [-1, -phi, 0], [1, -phi, 0],
      [0, -1, phi], [0, 1, phi], [0, -1, -phi], [0, 1, -phi],
      [phi, 0, -1], [phi, 0, 1], [-phi, 0, -1], [-phi, 0, 1]
    ];
    const icoVerts = rawIco.map(([x, y, z]) => {
      const len = Math.hypot(x, y, z);
      return [x / len, y / len, z / len];
    });
    const icoEdges = [];
    for (let i = 0; i < icoVerts.length; i++) {
      for (let j = i + 1; j < icoVerts.length; j++) {
        const d = Math.hypot(
          icoVerts[i][0] - icoVerts[j][0],
          icoVerts[i][1] - icoVerts[j][1],
          icoVerts[i][2] - icoVerts[j][2]
        );
        if (d < 1.15) icoEdges.push([i, j]);
      }
    }

    // Inner Octahedron vertices (counter-rotating core)
    const octVerts = [
      [1, 0, 0], [-1, 0, 0],
      [0, 1, 0], [0, -1, 0],
      [0, 0, 1], [0, 0, -1]
    ];
    const octEdges = [
      [0, 2], [0, 3], [0, 4], [0, 5],
      [1, 2], [1, 3], [1, 4], [1, 5],
      [2, 4], [4, 3], [3, 5], [5, 2]
    ];

    let angleX = 0.4;
    let angleY = 0.2;
    let targetVelX = 0.008;
    let targetVelY = 0.012;

    const onMouseMove = (e) => {
      const nx = (e.clientX / window.innerWidth - 0.5) * 0.04;
      const ny = (e.clientY / window.innerHeight - 0.5) * 0.04;
      targetVelY = 0.01 + nx;
      targetVelX = 0.007 + ny;
    };
    window.addEventListener("mousemove", onMouseMove);

    const project = (verts, rx, ry, cx, cy, radius) => {
      const cosX = Math.cos(rx), sinX = Math.sin(rx);
      const cosY = Math.cos(ry), sinY = Math.sin(ry);
      return verts.map(([vx, vy, vz]) => {
        const x1 = vx * cosY - vz * sinY;
        const z1 = vx * sinY + vz * cosY;
        const y2 = vy * cosX - z1 * sinX;
        const z2 = vy * sinX + z1 * cosX;
        const scale = 2.7 / (2.7 - z2 * 0.65);
        return { x: cx + x1 * radius * scale, y: cy + y2 * radius * scale, z: z2 };
      });
    };

    let raf;
    const render = (time) => {
      raf = requestAnimationFrame(render);
      ctx.clearRect(0, 0, size, size);

      angleX += targetVelX;
      angleY += targetVelY;

      const cx = size / 2;
      const cy = size / 2;

      // Central core pulse aura
      const aura = ctx.createRadialGradient(cx, cy, 2, cx, cy, 92);
      aura.addColorStop(0, "rgba(34, 211, 238, 0.22)");
      aura.addColorStop(0.55, "rgba(168, 85, 247, 0.08)");
      aura.addColorStop(1, "transparent");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, 92, 0, Math.PI * 2);
      ctx.fill();

      // Perimeter HUD Calibration Reticle Ticks
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(time * 0.00025);
      for (let t = 0; t < 24; t++) {
        const a = (t / 24) * Math.PI * 2;
        const r1 = t % 6 === 0 ? 132 : 137;
        const r2 = 143;
        ctx.strokeStyle = t % 6 === 0 ? "rgba(34, 211, 238, 0.55)" : "rgba(148, 163, 184, 0.22)";
        ctx.lineWidth = t % 6 === 0 ? 1.6 : 1;
        ctx.beginPath();
        ctx.moveTo(Math.cos(a) * r1, Math.sin(a) * r1);
        ctx.lineTo(Math.cos(a) * r2, Math.sin(a) * r2);
        ctx.stroke();
      }
      ctx.restore();

      // 3 Inclined Holographic Orbital Rings with Electron Nodes
      const ringConfigs = [
        { tilt: time * 0.0006, ry: 0.34, rx: 124, color: "rgba(34, 211, 238, 0.38)", nodeColor: "#22d3ee", speed: 0.0022 },
        { tilt: -time * 0.0008 + 1.05, ry: 0.38, rx: 112, color: "rgba(236, 72, 153, 0.32)", nodeColor: "#ec4899", speed: -0.0028 },
        { tilt: time * 0.00045 + 2.1, ry: 0.32, rx: 100, color: "rgba(168, 85, 247, 0.34)", nodeColor: "#a855f7", speed: 0.0031 }
      ];
      ringConfigs.forEach((rc) => {
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(rc.tilt);
        ctx.scale(1, rc.ry);
        ctx.strokeStyle = rc.color;
        ctx.lineWidth = 1.3;
        ctx.beginPath();
        ctx.arc(0, 0, rc.rx, 0, Math.PI * 2);
        ctx.stroke();

        // Orbiting telemetry particle on ring
        const nodeA = time * rc.speed;
        ctx.fillStyle = rc.nodeColor;
        ctx.shadowColor = rc.nodeColor;
        ctx.shadowBlur = 10;
        ctx.beginPath();
        ctx.arc(Math.cos(nodeA) * rc.rx, Math.sin(nodeA) * rc.rx, 3.6, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // Inner Octahedron (counter-rotating)
      const projOct = project(octVerts, -angleX * 1.4, -angleY * 1.3, cx, cy, 42);
      octEdges.forEach(([a, b]) => {
        ctx.strokeStyle = "rgba(236, 72, 153, 0.58)";
        ctx.lineWidth = 1.25;
        ctx.beginPath();
        ctx.moveTo(projOct[a].x, projOct[a].y);
        ctx.lineTo(projOct[b].x, projOct[b].y);
        ctx.stroke();
      });

      // Outer Icosahedron
      const projIco = project(icoVerts, angleX, angleY, cx, cy, 86);
      icoEdges.forEach(([a, b]) => {
        const pa = projIco[a], pb = projIco[b];
        const depthAlpha = Math.max(0.2, Math.min(0.95, (pa.z + pb.z + 2) / 3.4));
        const grad = ctx.createLinearGradient(pa.x, pa.y, pb.x, pb.y);
        grad.addColorStop(0, `rgba(34, 211, 238, ${depthAlpha})`);
        grad.addColorStop(1, `rgba(168, 85, 247, ${depthAlpha})`);
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.65;
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.stroke();
      });

      projIco.forEach((p) => {
        const alpha = Math.max(0.3, Math.min(1, (p.z + 1.2) / 2.2));
        ctx.fillStyle = `rgba(34, 211, 238, ${alpha})`;
        ctx.shadowColor = "rgba(34, 211, 238, 0.95)";
        ctx.shadowBlur = 9;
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

  return <canvas ref={canvasRef} className="w-[260px] h-[260px] sm:w-[300px] sm:h-[300px] mx-auto" />;
}
