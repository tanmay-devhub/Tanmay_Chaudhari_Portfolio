"use client";
import { useEffect, useRef } from "react";

type Star = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  intensity: number;
  life: number;
  decay: number;
  twinkleFreq: number;
  twinklePhase: number;
  twinkleAmp: number;
  color: [number, number, number];
  ambient: boolean;
};

const STAR_TINTS: Array<[number, number, number]> = [
  [200, 220, 255],
  [225, 235, 255],
  [245, 248, 255],
  [255, 250, 240],
  [255, 244, 220],
  [255, 232, 190],
  [255, 210, 160],
];

const LIGHT_STAR_TINTS: Array<[number, number, number]> = [
  [30, 45, 80],
  [45, 55, 90],
  [30, 30, 45],
  [50, 40, 30],
  [70, 45, 25],
];

function pickColor(light: boolean): [number, number, number] {
  const pool = light ? LIGHT_STAR_TINTS : STAR_TINTS;
  const r = Math.pow(Math.random(), 1.3);
  return pool[Math.min(pool.length - 1, Math.floor(r * pool.length))];
}

function powerLawSize(min: number, max: number, exp = 3.0): number {
  const u = Math.random();
  return min + (max - min) * Math.pow(u, exp);
}

export default function Constellation() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    let width = 0;
    let height = 0;
    let isLight = document.documentElement.getAttribute("data-theme") === "light";

    const stars: Star[] = [];
    const maxStars = 120;
    let cursorX = -9999;
    let cursorY = -9999;
    let lastSpawn = 0;
    let raf = 0;
    let frame = 0;

    // themeProgress: 1 = dark, 0 = light. Stars fade in light mode.
    let themeProgress = isLight ? 0 : 1;

    const makeAmbientStar = (): Star => {
      const size = powerLawSize(0.55, 2.6, 3.0);
      const intensity = 0.45 + Math.random() * 0.55;
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.04,
        vy: (Math.random() - 0.5) * 0.04,
        size,
        intensity,
        life: 1,
        decay: 0,
        twinkleFreq: 0.003 + Math.random() * 0.01,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleAmp: 0.04 + Math.random() * 0.09,
        color: pickColor(isLight),
        ambient: true,
      };
    };

    const seedAmbient = () => {
      for (let i = stars.length - 1; i >= 0; i--) {
        if (stars[i].ambient) stars.splice(i, 1);
      }
      const density = Math.floor((width * height) / 14000);
      for (let i = 0; i < density; i++) stars.push(makeAmbientStar());
    };

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = width + "px";
      canvas.style.height = height + "px";
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seedAmbient();
    };

    const spawnStar = (x: number, y: number) => {
      if (stars.length >= maxStars) {
        for (let i = 0; i < stars.length; i++) {
          if (!stars[i].ambient) {
            stars.splice(i, 1);
            break;
          }
        }
      }
      const size = powerLawSize(0.9, 2.6, 2.2);
      stars.push({
        x: x + (Math.random() - 0.5) * 22,
        y: y + (Math.random() - 0.5) * 22,
        vx: (Math.random() - 0.5) * 0.32,
        vy: (Math.random() - 0.5) * 0.32,
        size,
        intensity: 0.75 + Math.random() * 0.25,
        life: 1,
        decay: 0.006 + Math.random() * 0.005,
        twinkleFreq: 0.008 + Math.random() * 0.014,
        twinklePhase: Math.random() * Math.PI * 2,
        twinkleAmp: 0.06 + Math.random() * 0.1,
        color: pickColor(isLight),
        ambient: false,
      });
    };

    const onMove = (e: MouseEvent) => {
      cursorX = e.clientX;
      cursorY = e.clientY;
      const now = performance.now();
      if (now - lastSpawn > 32) {
        spawnStar(cursorX, cursorY);
        lastSpawn = now;
      }
    };

    const onLeave = () => {
      cursorX = -9999;
      cursorY = -9999;
    };

    const linkDistance = 130;
    const cursorPull = 190;
    const linkableThreshold = 0.45;

    const drawStar = (s: Star, alpha: number) => {
      const [r, g, b] = s.color;
      const glowRadius = s.size * (5 + s.intensity * 6);
      const grad = ctx.createRadialGradient(s.x, s.y, 0, s.x, s.y, glowRadius);
      grad.addColorStop(0, `rgba(${r}, ${g}, ${b}, ${alpha * 0.9})`);
      grad.addColorStop(0.25, `rgba(${r}, ${g}, ${b}, ${alpha * 0.35})`);
      grad.addColorStop(0.6, `rgba(${r}, ${g}, ${b}, ${alpha * 0.08})`);
      grad.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
      ctx.fillStyle = grad;
      ctx.beginPath();
      ctx.arc(s.x, s.y, glowRadius, 0, Math.PI * 2);
      ctx.fill();

      const coreR = Math.min(255, r + 30);
      const coreG = Math.min(255, g + 25);
      const coreB = Math.min(255, b + 20);
      ctx.fillStyle = `rgba(${coreR}, ${coreG}, ${coreB}, ${alpha})`;
      ctx.beginPath();
      ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
      ctx.fill();

      if (s.intensity > 0.7 && s.size > 1.4) {
        const spikeLen = s.size * (8 + s.intensity * 10);
        const spikeAlpha = alpha * 0.55 * s.intensity;
        const drawSpike = (dx: number, dy: number) => {
          const gx = s.x + dx * spikeLen;
          const gy = s.y + dy * spikeLen;
          const sg = ctx.createLinearGradient(s.x, s.y, gx, gy);
          sg.addColorStop(0, `rgba(${coreR}, ${coreG}, ${coreB}, ${spikeAlpha})`);
          sg.addColorStop(1, `rgba(${r}, ${g}, ${b}, 0)`);
          ctx.strokeStyle = sg;
          ctx.lineWidth = 0.8;
          ctx.beginPath();
          ctx.moveTo(s.x, s.y);
          ctx.lineTo(gx, gy);
          ctx.stroke();
        };
        drawSpike(1, 0);
        drawSpike(-1, 0);
        drawSpike(0, 1);
        drawSpike(0, -1);
      }
    };

    const tick = () => {
      frame++;

      const nowLight =
        document.documentElement.getAttribute("data-theme") === "light";
      if (nowLight !== isLight) {
        isLight = nowLight;
        for (const s of stars) {
          if (s.ambient) s.color = pickColor(isLight);
        }
      }
      const target = isLight ? 0 : 1;
      themeProgress += (target - themeProgress) * 0.035;

      ctx.clearRect(0, 0, width, height);

      for (let i = stars.length - 1; i >= 0; i--) {
        const s = stars[i];
        s.x += s.vx;
        s.y += s.vy;
        if (s.ambient) {
          if (s.x < -10) s.x = width + 10;
          if (s.x > width + 10) s.x = -10;
          if (s.y < -10) s.y = height + 10;
          if (s.y > height + 10) s.y = -10;
        } else {
          s.life -= s.decay;
          if (s.life <= 0) {
            stars.splice(i, 1);
            continue;
          }
        }
      }

      const starVisibility = 0.3 + themeProgress * 0.7;

      ctx.lineWidth = 0.6;
      for (let i = 0; i < stars.length; i++) {
        const a = stars[i];
        if (a.intensity < linkableThreshold) continue;
        for (let j = i + 1; j < stars.length; j++) {
          const b = stars[j];
          if (b.intensity < linkableThreshold) continue;
          const dx = a.x - b.x;
          const dy = a.y - b.y;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < linkDistance * linkDistance) {
            const dist = Math.sqrt(dist2);
            const linkAlpha =
              (1 - dist / linkDistance) *
              0.16 *
              Math.min(a.life, b.life) *
              Math.min(a.intensity, b.intensity) *
              starVisibility;
            const [ar, ag, ab] = a.color;
            ctx.strokeStyle = `rgba(${ar}, ${ag}, ${ab}, ${linkAlpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
      }

      if (cursorX > -9000) {
        for (let i = 0; i < stars.length; i++) {
          const s = stars[i];
          const dx = s.x - cursorX;
          const dy = s.y - cursorY;
          const dist2 = dx * dx + dy * dy;
          if (dist2 < cursorPull * cursorPull) {
            const dist = Math.sqrt(dist2);
            const linkAlpha =
              (1 - dist / cursorPull) *
              0.32 *
              s.life *
              (0.4 + s.intensity * 0.6);
            const [r, g, b] = s.color;
            ctx.strokeStyle = `rgba(${r}, ${g}, ${b}, ${linkAlpha})`;
            ctx.lineWidth = 0.7;
            ctx.beginPath();
            ctx.moveTo(s.x, s.y);
            ctx.lineTo(cursorX, cursorY);
            ctx.stroke();
          }
        }
      }

      for (const s of stars) {
        const wave = Math.sin(frame * s.twinkleFreq + s.twinklePhase);
        const twinkle = 1 - s.twinkleAmp * (1 - (wave + 1) * 0.5);
        const baseAlpha = s.life * (s.ambient ? 0.85 : 0.95) * twinkle;
        const alpha = s.ambient ? baseAlpha * starVisibility : baseAlpha;
        drawStar(s, alpha);
      }

      raf = requestAnimationFrame(tick);
    };

    resize();
    window.addEventListener("resize", resize);
    window.addEventListener("mousemove", onMove, { passive: true });
    window.addEventListener("mouseleave", onLeave);
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
      window.removeEventListener("mousemove", onMove);
      window.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="constellation-bg" aria-hidden="true" />;
}
