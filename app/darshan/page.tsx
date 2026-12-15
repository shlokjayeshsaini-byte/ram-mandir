import type { Metadata } from "next";
import { deities } from "@/content/mandir";
import { hall, shrineList } from "@/content/photos";
import { Bell } from "@/components/Bell";
import { MandirNav } from "@/components/MandirNav";
import { Pic } from "@/components/Pic";
import { Viewer } from "@/components/Viewer";

export const metadata: Metadata = { title: "Darshan", description: "See the shrines of Shree Ram Mandir, Nairobi: Ram Parivar, Radha Krishna, Durga Maa, Hanumanji and more.", alternates: { canonical: "/darshan" } };

export default function DarshanPage() {
  return (
    <>
      <MandirNav here="/darshan" />
      <div className="section darshan-head"><div className="wrap">
        <div><h1>Darshan</h1><p className="lead">Wherever you are, take a moment at each shrine. Tap a photo to see it full size.</p></div>
        <Bell />
      </div>
      <div className="wrap"><Viewer arches className="shrines shrines-all" shots={shrineList} /></div></div>
      <section className="inside"><Pic shot={hall} sizes="100vw" /></section>
      <section className="section"><div className="wrap"><h2>All the deities at the mandir</h2><ul className="wall">{deities.map((d) => <li key={d}>{d}</li>)}</ul></div></section>
    </>
  );
}
