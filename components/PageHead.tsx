import type { Shot } from "@/content/photos";
import { Pic } from "./Pic";

export function PageHead({ title, lead, shot, sections }: { title: string; lead: string; shot?: Shot; sections?: [string, string][] }) {
  return (
    <div className={shot ? "page-head has-photo" : "page-head"}>
      <div className="wrap page-head-grid">
        <div>
          <h1>{title}</h1>
          <p className="lead">{lead}</p>
          {sections ? <nav aria-label="On this page" className="jump">{sections.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}</nav> : null}
        </div>
        {shot ? <Pic shot={shot} sizes="(max-width: 900px) 100vw, 60vw" preload /> : null}
      </div>
    </div>
  );
}
