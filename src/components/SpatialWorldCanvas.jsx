import React, { useEffect, useRef } from "react";

const LIGHTING_PRESETS = {
  default: {
    skyTop: "#121d22",
    skyBot: "#080d10",
    lightDir: [-0.55, -0.7, 0.72],
    fillTint: "#d5b579",
    shadowTint: "#0e1518",
    snow: false
  },
  sunset: {
    skyTop: "#241914",
    skyBot: "#0d0908",
    lightDir: [-0.8, -0.35, 0.65],
    fillTint: "#e2a266",
    shadowTint: "#16100e",
    snow: false
  },
  night: {
    skyTop: "#0a111a",
    skyBot: "#04070b",
    lightDir: [0.45, -0.75, 0.68],
    fillTint: "#8da9d8",
    shadowTint: "#080c12",
    snow: false
  },
  snow: {
    skyTop: "#132026",
    skyBot: "#080e11",
    lightDir: [0.2, -0.82, 0.78],
    fillTint: "#dce8eb",
    shadowTint: "#0c1417",
    snow: true
  }
};

function hexToRgb(hex) {
  const clean = (hex || "#d5b579").replace("#", "");
  const num = parseInt(clean.length === 3 ? clean.replace(/(.)/g, "$1$1") : clean, 16);
  return [(num >> 16) & 255, (num >> 8) & 255, num & 255];
}

function mixRgb(a, b, t) {
  return [
    Math.round(a[0] + (b[0] - a[0]) * t),
    Math.round(a[1] + (b[1] - a[1]) * t),
    Math.round(a[2] + (b[2] - a[2]) * t)
  ];
}

/**
 * Interactive 60fps 3D Procedural Architecture Canvas
 * Supports drag orbit, zoom, real-time Metamorphosis progress (0..1),
 * weather/lighting modes, and 7 bespoke architectural geometries matching each door.
 */
export default function SpatialWorldCanvas({
  mode = "foundry",
  tone = "#d9a25e",
  progress = 0,
  playing = true,
  speed = 1,
  zoom = 1,
  lighting = "default",
  onZoomChange
}) {
  const canvasRef = useRef(null);
  const stateRef = useRef({
    mode,
    tone,
    progress,
    playing,
    speed,
    zoom,
    lighting
  });

  useEffect(() => {
    stateRef.current = { mode, tone, progress, playing, speed, zoom, lighting };
  }, [mode, tone, progress, playing, speed, zoom, lighting]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");

    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
    };
    resize();
    window.addEventListener("resize", resize);

    let yaw = 0.65;
    let pitch = 0.36;
    let targetYaw = 0.65;
    let targetPitch = 0.36;
    let dragging = false;
    let lastX = 0;
    let lastY = 0;

    const onPointerDown = (e) => {
      dragging = true;
      lastX = e.clientX;
      lastY = e.clientY;
    };
    const onPointerMove = (e) => {
      if (!dragging) return;
      const dx = e.clientX - lastX;
      const dy = e.clientY - lastY;
      lastX = e.clientX;
      lastY = e.clientY;
      targetYaw += dx * 0.0065;
      targetPitch = Math.max(-0.55, Math.min(1.15, targetPitch + dy * 0.0055));
    };
    const onPointerUp = () => {
      dragging = false;
    };
    const onWheel = (e) => {
      if (!onZoomChange) return;
      const next = Math.max(0.65, Math.min(1.85, stateRef.current.zoom - e.deltaY * 0.0008));
      onZoomChange(Number(next.toFixed(2)));
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    canvas.addEventListener("wheel", onWheel, { passive: true });

    // Snow / atmospheric dust motes
    const motes = Array.from({ length: 75 }, (_, i) => ({
      x: Math.random(),
      y: Math.random(),
      r: 0.8 + (i % 3) * 0.55,
      vy: 0.0005 + Math.random() * 0.0014,
      vx: (Math.random() - 0.5) * 0.0006,
      phase: Math.random() * Math.PI * 2
    }));

    const normalize = ([x, y, z]) => {
      const len = Math.hypot(x, y, z) || 1;
      return [x / len, y / len, z / len];
    };

    // Helper: push an oriented solid cuboid into quads list
    const pushBox = (quads, rotatePt, cx, cy, cz, sx, sy, sz, rotYLocal, accentRatio = 0.25) => {
      const hx = sx * 0.5;
      const hy = sy * 0.5;
      const hz = sz * 0.5;
      const cR = Math.cos(rotYLocal);
      const sR = Math.sin(rotYLocal);

      const localCorners = [
        [-hx, -hy, -hz],
        [hx, -hy, -hz],
        [hx, hy, -hz],
        [-hx, hy, -hz],
        [-hx, -hy, hz],
        [hx, -hy, hz],
        [hx, hy, hz],
        [-hx, hy, hz]
      ].map(([x, y, z]) => {
        const rx = x * cR - z * sR + cx;
        const rz = x * sR + z * cR + cz;
        return rotatePt([rx, y + cy, rz]);
      });

      const faces = [
        [0, 1, 2, 3],
        [5, 4, 7, 6],
        [4, 0, 3, 7],
        [1, 5, 6, 2],
        [4, 5, 1, 0],
        [3, 2, 6, 7]
      ];

      for (let f = 0; f < faces.length; f++) {
        const [i0, i1, i2, i3] = faces[f];
        const v0 = localCorners[i0];
        const v1 = localCorners[i1];
        const v2 = localCorners[i2];
        const v3 = localCorners[i3];

        const ax = v1[0] - v0[0];
        const ay = v1[1] - v0[1];
        const az = v1[2] - v0[2];
        const bx = v3[0] - v0[0];
        const by = v3[1] - v0[1];
        const bz = v3[2] - v0[2];

        const nx = ay * bz - az * by;
        const ny = az * bx - ax * bz;
        const nz = ax * by - ay * bx;
        if (nz < -0.01) continue;

        const n = normalize([nx, ny, nz]);
        const avgZ = (v0[2] + v1[2] + v2[2] + v3[2]) * 0.25;
        quads.push({
          pts: [v0, v1, v2, v3],
          n,
          avgZ,
          accentRatio
        });
      }
    };

    // Helper: push brass architectural wireframe rings / arcs
    const pushWireRing = (wires, rotatePt, cy, radius, segments, yTilt = 0, rot = 0) => {
      const pts = [];
      for (let i = 0; i <= segments; i++) {
        const a = (i / segments) * Math.PI * 2 + rot;
        const x = Math.cos(a) * radius;
        const z = Math.sin(a) * radius;
        const y = cy + Math.sin(a) * Math.sin(yTilt) * radius;
        pts.push(rotatePt([x, y, z]));
      }
      wires.push(pts);
    };

    let simTime = 0;
    let lastNow = performance.now();
    let raf;

    const render = (now) => {
      raf = requestAnimationFrame(render);
      const dt = Math.min(0.05, (now - lastNow) * 0.001);
      lastNow = now;

      const s = stateRef.current;
      const preset = LIGHTING_PRESETS[s.lighting] || LIGHTING_PRESETS.default;

      if (s.playing) {
        simTime += dt * s.speed;
        if (!dragging) {
          targetYaw += dt * 0.12 * s.speed;
        }
      }

      yaw += (targetYaw - yaw) * 0.08;
      pitch += (targetPitch - pitch) * 0.08;

      ctx.save();
      ctx.scale(dpr, dpr);

      // Sky gradient atmosphere
      const bgGrad = ctx.createRadialGradient(
        width * 0.5,
        height * 0.44,
        10,
        width * 0.5,
        height * 0.48,
        Math.max(width, height) * 0.72
      );
      bgGrad.addColorStop(0, preset.skyTop);
      bgGrad.addColorStop(1, preset.skyBot);
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, width, height);

      // Subtle atmospheric aura in room tone
      const toneRgb = hexToRgb(s.tone);
      const aura = ctx.createRadialGradient(
        width * 0.5,
        height * 0.48,
        0,
        width * 0.5,
        height * 0.48,
        Math.min(width, height) * 0.44
      );
      aura.addColorStop(0, `rgba(${toneRgb[0]},${toneRgb[1]},${toneRgb[2]},0.13)`);
      aura.addColorStop(0.6, `rgba(${toneRgb[0]},${toneRgb[1]},${toneRgb[2]},0.03)`);
      aura.addColorStop(1, "transparent");
      ctx.fillStyle = aura;
      ctx.fillRect(0, 0, width, height);

      // Camera rotation matrix
      const cy = Math.cos(yaw), sy = Math.sin(yaw);
      const cp = Math.cos(pitch), sp = Math.sin(pitch);

      const rotatePt = ([x, y, z]) => {
        const x1 = x * cy - z * sy;
        const z1 = x * sy + z * cy;
        const y2 = y * cp - z1 * sp;
        const z2 = y * sp + z1 * cp;
        return [x1, y2, z2];
      };

      const projectPt = ([x, y, z]) => {
        const scaleBase = Math.min(width, height) * 0.135 * s.zoom;
        const persp = 6.2 / (6.2 - z * 0.55);
        return [width * 0.5 + x * scaleBase * persp, height * 0.49 - y * scaleBase * persp];
      };

      const morph = s.progress; // 0..1 Metamorphosis scrub
      const quads = [];
      const wires = [];

      // Perspective datum floor rings beneath every world
      pushWireRing(wires, rotatePt, -1.65, 2.45, 56, 0, simTime * 0.05);
      pushWireRing(wires, rotatePt, -1.65, 1.55, 48, 0, -simTime * 0.04);

      if (s.mode === "foundry") {
        // Door I: Interlocking Monolith Towers & Rotating Brass Rings (Systems)
        pushBox(quads, rotatePt, 0, -0.25 + morph * 0.35, 0, 0.72, 2.5, 0.72, simTime * 0.18 + morph * 1.4, 0.35);
        for (let i = 0; i < 6; i++) {
          const ang = (i / 6) * Math.PI * 2 + morph * 1.2 + simTime * 0.22;
          const r = 1.25 + Math.sin(morph * Math.PI) * 0.45;
          const h = 1.1 + ((i % 3) + 1) * 0.45;
          const elevation = -0.9 + h * 0.5 + Math.sin(morph * Math.PI + i) * 0.35;
          pushBox(quads, rotatePt, Math.cos(ang) * r, elevation, Math.sin(ang) * r, 0.42, h, 0.42, -ang, i % 2 === 0 ? 0.55 : 0.2);
        }
        pushWireRing(wires, rotatePt, 0.45 + morph * 0.3, 1.85, 64, 0.35 + morph * 0.4, simTime * 0.3);
        pushWireRing(wires, rotatePt, -0.35, 2.1, 64, -0.3 - morph * 0.35, -simTime * 0.25);
      } else if (s.mode === "bells") {
        // Door II: Celestial Bellworks & Spectral Acoustic Arches (AI & ML)
        pushBox(quads, rotatePt, 0, -1.25, 0, 2.6, 0.18, 2.6, 0.15, 0.15);
        for (let i = 0; i < 9; i++) {
          const ang = (i / 9) * Math.PI * 2;
          const rad = 1.38;
          const wave = Math.sin(simTime * 2.1 + i * 0.75 + morph * Math.PI * 2);
          const colH = 1.05 + 0.65 * Math.abs(wave) + morph * 0.55;
          pushBox(quads, rotatePt, Math.cos(ang) * rad, -1.1 + colH * 0.5, Math.sin(ang) * rad, 0.24, colH, 0.24, ang, 0.62);
        }
        pushBox(quads, rotatePt, 0, 0.35 + morph * 0.45, 0, 0.62, 1.15, 0.62, simTime * 0.5, 0.85);
        pushWireRing(wires, rotatePt, 0.4 + morph * 0.45, 1.65, 56, 0.55, simTime * 0.4);
        pushWireRing(wires, rotatePt, 0.4 + morph * 0.45, 1.65, 56, -0.55, -simTime * 0.4);
      } else if (s.mode === "observatory") {
        // Door III: Polar Telemetry Observatory & Dual-Axis Geodesic Rings (Polaris / Field)
        pushBox(quads, rotatePt, 0, -0.95, 0, 1.65, 0.3, 1.65, simTime * 0.1, 0.22);
        pushBox(quads, rotatePt, 0, -0.25, 0, 0.95, 1.05, 0.95, -simTime * 0.15 + morph, 0.45);
        pushBox(quads, rotatePt, 0, 0.65 + morph * 0.35, 0, 0.44, 0.44, 0.44, simTime * 0.45, 0.85);
        for (let rIdx = 0; rIdx < 4; rIdx++) {
          pushWireRing(
            wires,
            rotatePt,
            0.25 + morph * 0.25,
            1.25 + rIdx * 0.28,
            60,
            (rIdx - 1.5) * (0.45 + morph * 0.25),
            simTime * (0.2 + rIdx * 0.08)
          );
        }
      } else if (s.mode === "monoliths") {
        // Door IV: Statistical Stepped Datum & SQL Distribution Terraces (Data & Evidence)
        const steps = [
          [0.0, 0.0, 1.85],
          [-0.95, -0.65, 1.35],
          [0.95, -0.55, 1.6],
          [-0.8, 0.85, 1.1],
          [0.85, 0.78, 1.45],
          [-1.5, 0.05, 0.72],
          [1.55, 0.1, 0.95]
        ];
        steps.forEach(([sx, sz, sh], idx) => {
          const dynamicH = sh * (0.55 + morph * 0.75 + 0.12 * Math.sin(simTime * 1.4 + idx));
          pushBox(
            quads,
            rotatePt,
            sx * (1 + morph * 0.16),
            -1.35 + dynamicH * 0.5,
            sz * (1 + morph * 0.16),
            0.52,
            dynamicH,
            0.52,
            morph * 0.35,
            idx === 0 ? 0.82 : 0.42
          );
        });
        pushWireRing(wires, rotatePt, -0.35 + morph * 0.5, 2.2, 64, 0.12, simTime * 0.18);
      } else if (s.mode === "prism") {
        // Door V: Five-Facet Career Lens Colonade (Roles)
        pushBox(quads, rotatePt, 0, -1.2, 0, 2.2, 0.22, 2.2, morph * 0.5, 0.2);
        for (let p = 0; p < 5; p++) {
          const a = (p / 5) * Math.PI * 2 + morph * (Math.PI * 0.8) + simTime * 0.18;
          const dist = 1.15 + Math.sin(morph * Math.PI) * 0.35;
          pushBox(quads, rotatePt, Math.cos(a) * dist, -0.1, Math.sin(a) * dist, 0.34, 1.85, 0.55, -a, 0.58);
        }
        pushWireRing(wires, rotatePt, 0.85, 1.48, 56, 0.25, -simTime * 0.3);
      } else if (s.mode === "helix") {
        // Door VI: Ascending Helical Chronicle Stairway (Time / Chronicle)
        const count = 14;
        for (let i = 0; i < count; i++) {
          const frac = i / count;
          const ang = frac * Math.PI * 2.4 + simTime * 0.25 + morph * 1.8;
          const y = -1.25 + frac * (2.2 + morph * 0.75);
          const rad = 0.85 + (1 - frac) * 0.45;
          pushBox(quads, rotatePt, Math.cos(ang) * rad, y, Math.sin(ang) * rad, 0.62, 0.14, 0.34, -ang, 0.35 + frac * 0.5);
        }
        pushBox(quads, rotatePt, 0, -0.1, 0, 0.26, 2.75, 0.26, simTime * 0.1, 0.2);
      } else {
        // Door VII: Converging Threshold Arches (Paths / Connect)
        for (let a = 0; a < 5; a++) {
          const zOff = (a - 2) * (0.72 - morph * 0.26);
          const span = 1.25 - a * 0.08;
          pushBox(quads, rotatePt, -span, -0.15, zOff, 0.24, 2.25, 0.24, 0, 0.48);
          pushBox(quads, rotatePt, span, -0.15, zOff, 0.24, 2.25, 0.24, 0, 0.48);
          pushBox(quads, rotatePt, 0, 1.05, zOff, span * 2 + 0.24, 0.22, 0.24, 0, 0.72);
        }
        pushWireRing(wires, rotatePt, 0.1, 2.05, 64, Math.PI * 0.5, simTime * 0.2);
      }

      // Painter's depth sort
      quads.sort((a, b) => a.avgZ - b.avgZ);

      const fillBase = hexToRgb(preset.fillTint);
      const darkBase = hexToRgb(preset.shadowTint);
      const lightVec = normalize(preset.lightDir);

      // Draw solid light-shaded architectural faces
      for (let i = 0; i < quads.length; i++) {
        const q = quads[i];
        const diff = Math.max(0.14, q.n[0] * lightVec[0] + q.n[1] * lightVec[1] + q.n[2] * lightVec[2]);
        const rim = Math.pow(1 - Math.max(0, q.n[2]), 2.4);

        const surfaceTint = mixRgb(fillBase, toneRgb, q.accentRatio);
        const lit = mixRgb(darkBase, surfaceTint, Math.min(1, diff * 0.92 + rim * 0.28));

        const p0 = projectPt(q.pts[0]);
        const p1 = projectPt(q.pts[1]);
        const p2 = projectPt(q.pts[2]);
        const p3 = projectPt(q.pts[3]);

        ctx.beginPath();
        ctx.moveTo(p0[0], p0[1]);
        ctx.lineTo(p1[0], p1[1]);
        ctx.lineTo(p2[0], p2[1]);
        ctx.lineTo(p3[0], p3[1]);
        ctx.closePath();

        ctx.fillStyle = `rgb(${lit[0]},${lit[1]},${lit[2]})`;
        ctx.fill();
        ctx.strokeStyle = `rgba(213, 181, 121, ${0.14 + diff * 0.22})`;
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      // Draw subtle architectural brass orbital guide rings
      ctx.lineWidth = 0.9;
      for (let w = 0; w < wires.length; w++) {
        const loop = wires[w];
        ctx.beginPath();
        for (let k = 0; k < loop.length; k++) {
          const [px, py] = projectPt(loop[k]);
          if (k === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        }
        ctx.strokeStyle =
          w < 2 ? "rgba(199, 169, 107, 0.22)" : `rgba(${toneRgb[0]},${toneRgb[1]},${toneRgb[2]},0.42)`;
        ctx.stroke();
      }

      // Atmospheric motes / Arctic snowfall when preset.snow is enabled
      for (let m = 0; m < motes.length; m++) {
        const pt = motes[m];
        pt.y += pt.vy * (preset.snow ? 2.4 : 0.7);
        pt.x += pt.vx + Math.sin(now * 0.0008 + pt.phase) * 0.00025;
        if (pt.y > 1.02) {
          pt.y = -0.02;
          pt.x = Math.random();
        }
        if (pt.x > 1) pt.x = 0;
        if (pt.x < 0) pt.x = 1;

        ctx.fillStyle = preset.snow
          ? "rgba(232, 244, 248, 0.58)"
          : "rgba(213, 181, 121, 0.24)";
        ctx.beginPath();
        ctx.arc(pt.x * width, pt.y * height, preset.snow ? pt.r * 1.15 : pt.r * 0.75, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    };

    raf = requestAnimationFrame(render);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointerdown", onPointerDown);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      canvas.removeEventListener("wheel", onWheel);
    };
  }, [onZoomChange]);

  return (
    <canvas
      ref={canvasRef}
      aria-label="Interactive three-dimensional architectural scene. Drag to orbit, scroll to zoom."
      className="fixed inset-0 w-screen h-screen block cursor-grab active:cursor-grabbing z-0"
    />
  );
}
