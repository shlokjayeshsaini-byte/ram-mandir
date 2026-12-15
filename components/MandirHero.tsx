import Link from "next/link";
import { mandir } from "@/content/site";
import { Colonnade } from "./Colonnade";

export function MandirHero() {
  return (
    <section className="hero hero-mandir">
      <div className="wrap">
        <p lang="hi" className="hero-hi">{mandir.hindi}</p>
        <h1>{mandir.fullName}</h1>
        <p className="hero-by">A home for prayer, festivals and seva in Parklands.</p>
        <div className="actions">
          <Link className="btn" href="/visit">Plan your visit</Link>
          <Link className="btn btn-line" href="/programmes">See programmes</Link>
        </div>
      </div>
      <Colonnade />
    </section>
  );
}
