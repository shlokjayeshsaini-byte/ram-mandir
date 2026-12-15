"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mandir, mandirNav, nav } from "@/content/site";

export function Header({ katha }: { katha: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [last, setLast] = useState(path);
  const button = useRef<HTMLButtonElement>(null);
  if (last !== path) {
    setLast(path);
    setOpen(false);
  }
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  const links = katha ? nav : nav.filter((l) => l.href !== "/katha");
  const ours = mandirNav.some((l) => l.href === path);
  return (
    <>
      <header className="header" onBlur={(e) => { if (open && e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) setOpen(false); }}>
        <div className="wrap header-bar">
          <Link href="/" className="brand" aria-label={`${mandir.fullName}, home`}>
            <Image src="/brand/logo.png" alt="" width={84} height={58} unoptimized loading="eager" />
            <span><b>{mandir.name}</b><span>Nairobi</span></span>
          </Link>
          <button ref={button} type="button" className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>{open ? "Close" : "Menu"}</button>
          <nav id="menu" className={open ? "menu open" : "menu"} aria-label="Main">
            {links.map((l) => (
              <Link key={l.href} href={l.href} aria-current={path === l.href || (l.href === "/about" && ours) ? "page" : undefined}>{l.label}</Link>
            ))}
            <div className="menu-more">
              {mandirNav.slice(1).map((l) => <Link key={l.href} href={l.href}>{l.label}</Link>)}
              <Link href="/app">Get the app</Link>
              <a href={`tel:${mandir.phone.replace(/\s/g, "")}`}>Call the office, {mandir.phoneLocal}</a>
            </div>
            <Link href="/donate" className="btn" aria-current={path === "/donate" ? "page" : undefined}>Donate</Link>
          </nav>
        </div>
      </header>
      <nav className="tabbar" aria-label="Quick links">
        <Link href="/community-events" aria-current={path === "/community-events" ? "page" : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 6h16v14H4zM4 10.500h16M8 3v5M16 3v5" /></svg>Events</Link>
        <a href={`tel:${mandir.phone.replace(/\s/g, "")}`}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 4h4l2 5-2.500 1.500a11 11 0 0 0 5 5L15 13l5 2v4a1 1 0 0 1-1 1A15 15 0 0 1 4 5a1 1 0 0 1 1-1z" /></svg>Call</a>
        <Link href="/visit" aria-current={path === "/visit" ? "page" : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 21c-4-5-6.500-8-6.500-11.500a6.500 6.500 0 0 1 13 0C18.500 13 16 16 12 21zM12 7.500v4M10 9.500h4" /></svg>Visit</Link>
        <Link href="/donate" aria-current={path === "/donate" ? "page" : undefined}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3c3.500 4 2.500 7 0 8c-2.500-1-3.500-4 0-8zM3 13q9 4.500 18 0q-1.500 7-6 7.500H9Q4.500 20 3 13z" /></svg>Donate</Link>
      </nav>
    </>
  );
}
