"use client";
import { Photo } from "@/components/Photo";
import { useEffect, useRef, useState, type ReactNode } from "react";
import type { Shot } from "@/content/photos";

/** Photos that open full screen. `frame` draws each thumbnail. */
export function Viewer({ shots, className, arches, captions, sizes = "(max-width: 700px) 60vw, 420px", children }: { shots: Shot[]; className: string; arches?: boolean; captions?: boolean; sizes?: string; children?: ReactNode }) {
  const [at, setAt] = useState<number | null>(null);
  const box = useRef<HTMLDialogElement>(null);
  const touch = useRef(0);
  const open = at !== null;
  useEffect(() => {
    if (open && !box.current?.open) box.current?.showModal();
  }, [open]);
  const step = (n: number) => setAt((v) => (v === null ? v : (v + n + shots.length) % shots.length));
  const s = open ? shots[at] : null;
  // The photos on either side load while this one is being looked at.
  const beside = open && shots.length > 1 ? [shots[(at + 1) % shots.length], shots[(at - 1 + shots.length) % shots.length]] : [];
  return (
    <>
      <ul className={className}>
        {shots.map((p, i) => (
          <li key={p.src}>
            <button type="button" className="shot" onClick={() => setAt(i)} aria-label={`Open photo: ${p.name ?? p.alt}`}>
              {arches ? (
                <span className="arch"><span><Photo src={p.src} alt="" width={p.width} height={p.height} sizes={sizes} /></span></span>
              ) : <Photo className="pic" src={p.src} alt="" width={p.width} height={p.height} sizes={sizes} />}
              {captions && p.name ? <span className="shot-caption">{p.name}</span> : null}
              {arches && p.name ? <span className="shot-name"><b>{p.name}</b><span lang="hi">{p.hindi}</span></span> : null}
            </button>
          </li>
        ))}
        {children}
      </ul>
      <dialog
        ref={box}
        className="viewer"
        aria-label="Photo"
        onClose={() => setAt(null)}
        onKeyDown={(e) => { if (e.key === "ArrowRight") step(1); if (e.key === "ArrowLeft") step(-1); }}
        onTouchStart={(e) => { touch.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => { const d = e.changedTouches[0].clientX - touch.current; if (Math.abs(d) > 60) step(d < 0 ? 1 : -1); }}
      >
        {s ? (
          <>
            <div className="viewer-stage"><Photo key={s.src} src={s.src} alt={s.alt} width={s.width} height={s.height} sizes="100vw" loading="eager" /></div>
            <div className="ahead" aria-hidden="true">{beside.map((b) => <Photo key={b.src} src={b.src} alt="" width={b.width} height={b.height} sizes="100vw" loading="eager" />)}</div>
            <div className="viewer-bar">
              <p aria-live="polite">{s.name ? <><b>{s.name}</b> <span lang="hi">{s.hindi}</span></> : s.alt}</p>
              <div>
                <button type="button" onClick={() => step(-1)}>Previous</button>
                <button type="button" onClick={() => step(1)}>Next</button>
                <button type="button" onClick={() => box.current?.close()}>Close</button>
              </div>
            </div>
          </>
        ) : null}
      </dialog>
    </>
  );
}
