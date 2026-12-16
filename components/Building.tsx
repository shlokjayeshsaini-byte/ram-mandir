"use client";
import { useEffect, useRef } from "react";

const W = 460;
/** Illustration of the proposed home. Floors settle into place once, when seen. */
export function Building() {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < innerHeight) return;
    el.dataset.build = "wait";
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { el.dataset.build = "go"; io.disconnect(); } }, { threshold: 0.3 });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const win = (n: number, y: number, h: number, fill: string) => Array.from({ length: n }, (_, i) => {
    const w = (W - 40) / n;
    const x = 20 + i * w + w * 0.2;
    const a = w * 0.6;
    return <path key={i} d={`M${x} ${y + h}v${-h * 0.62}h${a * 0.14}v${-h * 0.16}h${a * 0.16}v${-h * 0.12}q${a * 0.14} 0 ${a * 0.2} ${-h * 0.1}q${a * 0.06} ${h * 0.1} ${a * 0.2} ${h * 0.1}v${h * 0.12}h${a * 0.16}v${h * 0.16}h${a * 0.14}v${h * 0.62}z`} fill={fill} />;
  });
  const rows: [string, number, string, string, number][] = [
    ...Array.from({ length: 8 }, (_, i): [string, number, string, string, number] => ["homes", 44, "#f4d9a6", i % 3 === 1 ? "#e6aa32" : "#6e1e32", 9]).reverse(),
    ["free", 50, "#fff", "#aa1e82", 9], ["care", 50, "#fff", "#1e6e46", 9], ["upper", 54, "#f4d9a6", "#6e1e32", 5], ["lower", 46, "#e3bf82", "#6e1e32", 5],
  ];
  let y = 70;
  const total = rows.length;
  return (
    <figure ref={ref} className="building">
      <svg viewBox={`0 0 ${W + 40} 790`} role="img" aria-label="Illustration of the proposed building: basements for parking, two ground floors, a hospital floor, a floor with 42 free beds, and floors of rooms above, topped by a spire">
        <g transform="translate(20 0)">
          <g className="floor" style={{ ["--i" as string]: total }}>
            <path d="M188 70c3-30 20-46 34-56h16c14 10 31 26 34 56Z" fill="#f4d9a6" /><path d="M230 14V-6" stroke="#6e1e32" strokeWidth="3" /><path d="M231 0l22 7-22 7z" fill="#e6aa32" /><path d="M210 70c2-24 10-40 20-52c10 12 18 28 20 52" fill="none" stroke="#6e1e32" strokeWidth="3" />
            <path d="M60 70c2-18 12-28 20-34h10c8 6 18 16 20 34ZM350 70c2-18 12-28 20-34h10c8 6 18 16 20 34Z" fill="#f4d9a6" />
          </g>
          {rows.map(([k, h, wall, w, n], i) => {
            const top = y;
            y += h;
            return (
              <g key={i} className="floor" style={{ ["--i" as string]: total - 1 - i }}>
                <rect x="0" y={top} width={W} height={h - 2} fill={wall} />
                <rect x="-6" y={top} width={W + 12} height="5" fill="#6e1e32" />
                {k === "lower" || k === "upper" ? win(n, top + 12, h - 14, w) : win(n, top + 12, h - 20, w)}
              </g>
            );
          })}
          <rect x="-20" y={y} width={W + 40} height="6" fill="#1e6e46" />
          {[0, 1, 2].map((b) => <g key={b}><rect x="20" y={y + 10 + b * 38} width={W - 40} height="34" fill="#12125e" /><path d={Array.from({ length: 6 }, (_, c) => `M${48 + c * 62} ${y + 36 + b * 38}v-8l7-8h22l8 8h5v8z`).join("")} fill="#5a5ac8" /></g>)}
        </g>
      </svg>
      <figcaption>For illustration only. This is not the architect&apos;s drawing.</figcaption>
    </figure>
  );
}
