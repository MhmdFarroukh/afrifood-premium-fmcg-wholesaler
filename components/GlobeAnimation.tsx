import React, { useRef, useEffect } from "react";

type Dot = { x: number; y: number; z: number };

const GlobeAnimation: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let w = 0;
    let h = 0;
    let dpr = 1;

    // --- config (denser + more concentrated) ---
    const DOTS = 1600; // ✅ more dots = denser sphere
    const ROT_SPEED = 0.003;
    const TILT_X = -0.32;

    const DOT_COLOR = "#141414";
    const ARC_COLOR = "#141414";

    let radius = 0;
    let cx = 0;
    let cy = 0;
    let camera = 0;
    let rotation = 0;

    // Fibonacci sphere (uniform distribution)
    const dots: Dot[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < DOTS; i++) {
      const t = i / (DOTS - 1);
      const y = 1 - 2 * t; // 1..-1
      const r = Math.sqrt(1 - y * y);
      const a = goldenAngle * i;
      const x = Math.cos(a) * r;
      const z = Math.sin(a) * r;
      dots.push({ x, y, z });
    }

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;

      dpr = Math.min(2, window.devicePixelRatio || 1);
      w = parent.clientWidth;
      h = parent.clientHeight;

      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      canvas.style.width = `${w}px`;
      canvas.style.height = `${h}px`;

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      cx = w / 2;
      cy = h / 2;

      // ✅ smaller radius = more "concentrated" / less empty feel
      radius = Math.min(w, h) * 0.28;

      // ✅ closer camera = stronger perspective + denser center feel
      camera = radius * 2.7;
    };

    const rotateY = (p: Dot, a: number): Dot => {
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      return { x: p.x * ca + p.z * sa, y: p.y, z: -p.x * sa + p.z * ca };
    };

    const rotateX = (p: Dot, a: number): Dot => {
      const ca = Math.cos(a);
      const sa = Math.sin(a);
      return { x: p.x, y: p.y * ca - p.z * sa, z: p.y * sa + p.z * ca };
    };

    const project = (p: Dot) => {
      const X = p.x * radius;
      const Y = p.y * radius;
      const Z = p.z * radius;

      const scale = camera / (camera - Z);
      return {
        x: cx + X * scale,
        y: cy + Y * scale,
        scale,
        z: Z,
      };
    };

    const drawArcs = (rot: number) => {
      ctx.save();
      ctx.globalAlpha = 0.12; // ✅ a bit stronger
      ctx.strokeStyle = ARC_COLOR;
      ctx.lineWidth = 1;

      // latitude rings
      const latCount = 4;
      for (let i = 1; i <= latCount; i++) {
        const lat = (i / (latCount + 1)) * Math.PI - Math.PI / 2;
        ctx.beginPath();
        const steps = 180;
        let started = false;

        for (let s = 0; s <= steps; s++) {
          const lon = (s / steps) * Math.PI * 2;
          const p0: Dot = {
            x: Math.cos(lat) * Math.cos(lon),
            y: Math.sin(lat),
            z: Math.cos(lat) * Math.sin(lon),
          };

          let p = rotateY(p0, rot);
          p = rotateX(p, TILT_X);

          const pr = project(p);
          const front = pr.z > -radius * 0.05;

          if (front) {
            if (!started) {
              ctx.moveTo(pr.x, pr.y);
              started = true;
            } else {
              ctx.lineTo(pr.x, pr.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      // meridians
      const merCount = 4;
      for (let i = 0; i < merCount; i++) {
        const lon0 = (i / merCount) * Math.PI * 2;
        ctx.beginPath();
        const steps = 180;
        let started = false;

        for (let s = 0; s <= steps; s++) {
          const lat = (s / steps) * Math.PI - Math.PI / 2;
          const p0: Dot = {
            x: Math.cos(lat) * Math.cos(lon0),
            y: Math.sin(lat),
            z: Math.cos(lat) * Math.sin(lon0),
          };

          let p = rotateY(p0, rot);
          p = rotateX(p, TILT_X);

          const pr = project(p);
          const front = pr.z > -radius * 0.05;

          if (front) {
            if (!started) {
              ctx.moveTo(pr.x, pr.y);
              started = true;
            } else {
              ctx.lineTo(pr.x, pr.y);
            }
          } else {
            started = false;
          }
        }
        ctx.stroke();
      }

      ctx.restore();
    };

    const render = () => {
      rotation += ROT_SPEED;

      ctx.clearRect(0, 0, w, h);

      // Clip to globe silhouette
      ctx.save();
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.clip();

      drawArcs(rotation);

      const pts = dots
        .map((p) => {
          let r = rotateY(p, rotation);
          r = rotateX(r, TILT_X);
          return { ...project(r) };
        })
        .sort((a, b) => a.z - b.z);

      ctx.fillStyle = DOT_COLOR;

      for (const p of pts) {
        // depth 0..1
        const depth = (p.z + radius) / (2 * radius);

        // ✅ stronger visibility + "denser core" feeling
        // make front dots pop more, back dots still visible
        const alpha = 0.12 + Math.pow(depth, 1.6) * 0.75;

        // ✅ slightly bigger dots overall
        const size = Math.max(0.9, 2.6 * p.scale);

        ctx.globalAlpha = alpha;
        ctx.beginPath();
        ctx.arc(p.x, p.y, size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      // outer rim
      ctx.save();
      ctx.globalAlpha = 0.12;
      ctx.strokeStyle = DOT_COLOR;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();

      requestAnimationFrame(render);
    };

    resize();
    window.addEventListener("resize", resize);
    const raf = requestAnimationFrame(render);

    return () => {
      window.removeEventListener("resize", resize);
      cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <div className="absolute inset-0">
      {/* BIG QUOTE */}
      <div
        className="absolute left-[14%] top-[26%] max-w-[520px] text-[#111]/70"
        style={{
          fontFamily: 'ui-serif, Georgia, Cambria, "Times New Roman", Times, serif',
        }}
      >
        <p className="text-[44px] leading-[1.08] tracking-[-0.02em]">
          “Premium FMCG sourcing and logistics — built for scale across Africa.”
        </p>

        <p className="mt-4 text-[14px] font-medium tracking-[0.12em] text-[#111]/50">
          AFRIFOOD • SUPPLY • WAREHOUSING • DELIVERY
        </p>
      </div>

      {/* Globe canvas */}
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full pointer-events-none opacity-60 mix-blend-multiply"
      />
    </div>
  );
};

export default GlobeAnimation;
