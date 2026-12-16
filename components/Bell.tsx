"use client";
import { useRef } from "react";

/** A temple bell. Silent until it is tapped. */
export function Bell() {
  const audio = useRef<AudioContext | null>(null);
  const bell = useRef<SVGGElement>(null);
  function ring() {
    const ctx = (audio.current ??= new AudioContext());
    void ctx.resume();
    const t = ctx.currentTime + 0.02;
    const out = ctx.createGain();
    out.gain.value = 0.22;
    out.connect(ctx.destination);
    // Partials of a small brass bell: ratio to the strike note, loudness, seconds to fade.
    for (const [ratio, level, fade] of [[0.5, 0.5, 4.5], [1, 1, 3.6], [1.003, 0.5, 3.4], [1.19, 0.5, 2.6], [1.5, 0.35, 2], [2, 0.45, 1.6], [2.74, 0.25, 1], [3.76, 0.16, 0.6], [5.1, 0.1, 0.3]]) {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.frequency.value = 620 * ratio;
      gain.gain.setValueAtTime(0, t);
      gain.gain.linearRampToValueAtTime(level * 0.5, t + 0.006);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + fade);
      osc.connect(gain).connect(out);
      osc.start(t);
      osc.stop(t + fade);
    }
    if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
      bell.current?.animate([0, 15, -11, 7, -4, 2, 0].map((d) => ({ transform: `rotate(${d}deg)` })), { duration: 1900, easing: "ease-out" });
  }
  return (
    <button type="button" className="bell" onClick={ring}>
      <svg viewBox="0 0 64 72" aria-hidden="true">
        <g ref={bell} style={{ transformOrigin: "32px 4px" }}>
          <path d="M32 0v12" stroke="#8a5a12" strokeWidth="3" />
          <circle cx="32" cy="13" r="5" fill="#8a5a12" />
          <path d="M32 16c13 0 17 11 18 24c.6 8 4 12 8 15H6c4-3 7.400-7 8-15c1-13 5-24 18-24Z" fill="#e0a12a" />
          <path d="M14.500 36h35M12 46h40" stroke="#8a5a12" strokeWidth="2" />
          <rect x="4" y="54" width="56" height="5" rx="2.500" fill="#8a5a12" />
          <circle cx="32" cy="64" r="5" fill="#8a5a12" />
          <path d="M22 24q-4 6-4 20" stroke="#fbe3a6" strokeWidth="3" fill="none" strokeLinecap="round" />
        </g>
      </svg>
      <span>Sound the mandir bell</span>
    </button>
  );
}
