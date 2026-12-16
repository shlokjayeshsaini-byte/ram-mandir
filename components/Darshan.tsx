"use client";
import { Photo } from "@/components/Photo";
import Link from "next/link";
import { useEffect, useRef } from "react";
import { shrines } from "@/content/photos";
import { Bell } from "./Bell";

/**
 * The curtain opens as you scroll, as it does at darshan. The murtis never move.
 * Once open it stays open. Without JavaScript, or with reduced motion, it is
 * simply open from the start.
 */
export function Darshan() {
  const track = useRef<HTMLElement>(null);
  useEffect(() => {
    const el = track.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let frame = 0;
    let most = 0;
    const paint = () => {
      frame = 0;
      const pinned = matchMedia("(min-width: 901px) and (min-height: 620px)").matches;
      const r = (pinned ? el : el.querySelector("figure")!).getBoundingClientRect();
      const run = r.height - innerHeight;
      const raw = pinned ? (-r.top + innerHeight * 0.1) / (run * 0.85) : (innerHeight * 0.62 - r.top) / (innerHeight * 0.42);
      most = Math.max(most, Math.min(1, Math.max(0, raw)));
      el.style.setProperty("--open", most.toFixed(4));
      if (most === 1) stop();
    };
    const ask = () => { frame ||= requestAnimationFrame(paint); };
    const stop = () => { removeEventListener("scroll", ask); removeEventListener("resize", ask); };
    el.dataset.curtain = "on";
    paint();
    if (most < 1) {
      addEventListener("scroll", ask, { passive: true });
      addEventListener("resize", ask);
    }
    return () => { stop(); cancelAnimationFrame(frame); };
  }, []);
  const s = shrines.ramParivar;
  return (
    <section ref={track} className="darshan" aria-labelledby="darshan-title">
      <div className="darshan-stage">
        <div className="wrap darshan-grid">
          <div className="darshan-copy">
            <h2 id="darshan-title">Come for darshan</h2>
            <p className="lead">Darshan is the blessing of seeing, and being seen by, the divine. In the main shrine stand Shree Ram, Sita Mata and Lakshmanji, with Hanumanji in devotion beside them.</p>
            <div className="actions"><Link className="btn" href="/darshan">View all the shrines</Link></div>
            <Bell />
          </div>
          <figure className="sanctum">
            <span className="arch arch-wide"><span>
              <Photo src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="(max-width: 900px) 94vw, 780px" />
              <span className="curtain curtain-l" /><span className="curtain curtain-r" /><span className="pelmet" />
            </span></span>
            <figcaption><b>{s.name}</b> <span lang="hi">{s.hindi}</span></figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
