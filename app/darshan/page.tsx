import type { Metadata } from "next";
import { aartiLine } from "@/content/site";
import { deities } from "@/content/mandir";
import { hall, shrineList } from "@/content/photos";
import { Bell } from "@/components/Bell";
import { MandirNav } from "@/components/MandirNav";
import { Pic } from "@/components/Pic";
import { Viewer } from "@/components/Viewer";

export const metadata: Metadata = { title: "Darshan", description: "Darshan at Shree Ram Mandir, Nairobi: Shree Ram Parivar, Shree Radha Krishna, Durga Maa, Hanumanji and the other shrines.", alternates: { canonical: "/darshan" } };

export default function DarshanPage() {
  return (
    <>
      <MandirNav here="/darshan" />
      <div className="section darshan-head"><div className="wrap">
        <div><h1>Darshan</h1><p className="lead">May these images bring you closer to the divine, wherever you are. Select a shrine for a full view.</p><p>At the mandir, aarti is held {aartiLine}.</p></div>
        <Bell />
      </div>
      <div className="wrap"><Viewer arches className="shrines shrines-all" shots={shrineList} /></div></div>
      <section className="inside"><Pic shot={hall} sizes="100vw" /></section>
      <section className="section"><div className="wrap"><h2>Deities worshipped at the mandir</h2><ul className="wall">{deities.map((d) => <li key={d}>{d}</li>)}</ul></div></section>
    </>
  );
}
