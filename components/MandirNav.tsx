import Link from "next/link";
import { mandirNav } from "@/content/site";
export function MandirNav({ here }: { here: string }) {
  return <nav className="subnav" aria-label="Our mandir"><div className="wrap">{mandirNav.map((l) => <Link key={l.href} href={l.href} aria-current={l.href === here ? "page" : undefined}>{l.label}</Link>)}</div></nav>;
}
