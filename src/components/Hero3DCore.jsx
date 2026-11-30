import React, { useEffect, useRef } from "react";

/**
 * 60fps Volumetric 3D Sculpted Iridescent Liquid-Glass Torus Wave
 * Renders a solid surface-shaded 3D undulating torus/twisted crystal mesh
 * with painter's-algorithm depth sorting, studio specular highlights, and cursor tilt.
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

    const U_STEPS = 44;
    const V_STEPS = 18;

    let rotX = 0.55;
    let rotY = 0.35;
    let tiltX = 0;
    let tiltY = 0;

    const onMouseMove = (e) => {
      tiltY = (e.clientX / window.innerWidth - 0.5) * 1.4;
      tiltX = (e.clientY / window.innerHeight - 0.5) * 1.1;
    };
    window.addEventListener("mousemove", onMouseMove);

    const surfacePoint = (u, v, t) => {
      // Major radius with graceful organic 3-petal undulation
      const wave = 0.22 * Math.sin(3 * u + t * 1.2) + 0.12 * Math.cos(2 * u - t * 0.9);
      const R = 1.45 + wave;
      // Elliptical sculpted ribbon cross-section rotating along u
      const twist = u * 1.5 + t * 0.7;
      const rx = 0.56 * (1 + 0.18 * Math.cos(3 * u - t));
      const ry = 0.28;
      const lx = rx * Math.cos(v);
      const ly = ry * Math.sin(v);
      const rLocal = lx * Math.cos(twist) - ly * Math.sin(twist);
      const zLocal = lx * Math.sin(twist) + ly * Math.cos(twist);

      return [
        (R + rLocal) * Math.cos(u),
        (R + rLocal) * Math.sin(u),
        zLocal + 0.24 * Math.sin(3 * u + t * 0.8)
      ];
    };

    const normalize = (v) => {
      const l = Math.hypot(v[0], v[1], v[2]) || 1;
      return [v[0] / l, v[1] / l, v[2] / l];
    };

    const lightDir = normalize([-0.55, -0.65, 0.75]);
    const halfVec = normalize([-0.28, -0.34, 0.9]);

    let raf;
    const render = (timeMs) => {
      raf = requestAnimationFrame(render);
      const t = timeMs * 0.001;
      ctx.clearRect(0, 0, size, size);

      rotY += 0.0075 + tiltY * 0.025;
      rotX += (0.55 + tiltX * 0.55 - rotX) * 0.06;

      const cx = size / 2;
      const cy = size / 2;
      const scale = 58;

      // Soft chromatic studio glow behind sculpture
      const aura = ctx.createRadialGradient(cx, cy, 10, cx, cy, 145);
      aura.addColorStop(0, "rgba(255, 77, 166, 0.28)");
      aura.addColorStop(0.45, "rgba(192, 132, 252, 0.16)");
      aura.addColorStop(0.75, "rgba(255, 143, 92, 0.09)");
      aura.addColorStop(1, "transparent");
      ctx.fillStyle = aura;
      ctx.beginPath();
      ctx.arc(cx, cy, 145, 0, Math.PI * 2);
      ctx.fill();

      const cosX = Math.cos(rotX), sinX = Math.sin(rotX);
      const cosY = Math.cos(rotY), sinY = Math.sin(rotY);

      const rotatePoint = ([x, y, z]) => {
        const x1 = x * cosY - z * sinY;
        const z1 = x * sinY + z * cosY;
        const y2 = y * cosX - z1 * sinX;
        const z2 = y * sinX + z1 * cosX;
        return [x1, y2, z2];
      };

      const project = ([x, y, z]) => {
        const persp = 4.8 / (4.8 - z * 0.75);
        return [cx + x * scale * persp, cy + y * scale * persp, z];
      };

      // Build grid of rotated 3D points
      const grid = [];
      for (let i = 0; i <= U_STEPS; i++) {
        const u = (i / U_STEPS) * Math.PI * 2;
        const row = [];
        for (let j = 0; j <= V_STEPS; j++) {
          const v = (j / V_STEPS) * Math.PI * 2;
          const rotP = rotatePoint(surfacePoint(u, v, t));
          const proj = project(rotP);
          row.push({ rot: rotP, proj, uFrac: i / U_STEPS });
        }
        grid.push(row);
      }

      // Collect and depth-sort solid glossy quads
      const quads = [];
      for (let i = 0; i < U_STEPS; i++) {
        for (let j = 0; j < V_STEPS; j++) {
          const p00 = grid[i][j];
          const p10 = grid[i + 1][j];
          const p11 = grid[i + 1][j + 1];
          const p01 = grid[i][j + 1];

          // Surface normal in rotated view space
          const ax = p10.rot[0] - p00.rot[0];
          const ay = p10.rot[1] - p00.rot[1];
          const az = p10.rot[2] - p00.rot[2];
          const bx = p01.rot[0] - p00.rot[0];
          const by = p01.rot[1] - p00.rot[1];
          const bz = p01.rot[2] - p00.rot[2];

          const nx = ay * bz - az * by;
          const ny = az * bx - ax * bz;
          const nz = ax * by - ay * bx;
          if (nz < -0.02) continue; // backface culling for crisp solid volume

          const n = normalize([nx, ny, nz]);
          const avgZ = (p00.rot[2] + p10.rot[2] + p11.rot[2] + p01.rot[2]) * 0.25;
          const diff = Math.max(0.18, n[0] * lightDir[0] + n[1] * lightDir[1] + n[2] * lightDir[2]);
          const spec = Math.pow(Math.max(0, n[0] * halfVec[0] + n[1] * halfVec[1] + n[2] * halfVec[2]), 22);
          const fresnel = Math.pow(1 - Math.max(0, n[2]), 2.2);

          quads.push({
            pts: [p00.proj, p10.proj, p11.proj, p01.proj],
            avgZ,
            diff,
            spec,
            fresnel,
            uFrac: p00.uFrac
          });
        }
      }

      quads.sort((a, b) => a.avgZ - b.avgZ);

      for (let k = 0; k < quads.length; k++) {
        const q = quads[k];
        // Iridescent hue blending smoothly around loop + fresnel rim shift
        const hue = (322 + q.uFrac * 185 + q.fresnel * 45) % 360;
        const sat = Math.min(98, 78 + q.fresnel * 20);
        const light = Math.min(94, 30 + q.diff * 36 + q.spec * 52 + q.fresnel * 14);

        ctx.fillStyle = `hsl(${hue}, ${sat}%, ${light}%)`;
        ctx.strokeStyle = `hsla(${hue}, ${sat}%, ${Math.min(96, light + 6)}%, 0.4)`;
        ctx.lineWidth = 0.6;
        ctx.beginPath();
        ctx.moveTo(q.pts[0][0], q.pts[0][1]);
        ctx.lineTo(q.pts[1][0], q.pts[1][1]);
        ctx.lineTo(q.pts[2][0], q.pts[2][1]);
        ctx.lineTo(q.pts[3][0], q.pts[3][1]);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      }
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
      title="Move cursor to tilt sculpted 3D crystal ring"
    />
  );
}
