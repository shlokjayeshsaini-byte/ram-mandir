"use client";
import { useState } from "react";
import { centre } from "@/content/photos";
import { project } from "@/content/retirement-home";
import { Photo } from "./Photo";

/** The architects' picture of the proposed building. Pressing it plays the walkthrough; nothing loads from YouTube before that. */
export function Centre({ preload }: { preload?: boolean }) {
  const [playing, setPlaying] = useState(false);
  const v = project.video;
  return (
    <figure className="centre">
      {playing ? (
        <iframe src={`https://www.youtube-nocookie.com/embed/${v.youtube}?autoplay=1&rel=0&playsinline=1`} title={v.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
      ) : (
        <a className="play" href={`https://www.youtube.com/watch?v=${v.youtube}`} onClick={(e) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); setPlaying(true); }}>
          <Photo src={centre.src} alt={centre.alt} width={centre.width} height={centre.height} sizes="(max-width: 900px) 100vw, 600px" preload={preload} />
          <span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.500v15l12.500-7.500z" fill="currentColor" /></svg>Watch the video<span className="play-time">{v.length}</span></span>
        </a>
      )}
      <figcaption>{playing ? v.credit : "Architects' impression, November 2026"}</figcaption>
    </figure>
  );
}
