"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { mandir, nav } from "@/content/site";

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

  const links = katha ? [{ href: "/katha", label: "Ram Katha" }, ...nav] : nav;
  return (
    <header className="header">
      <div className="wrap header-bar">
        <Link href="/" className="brand" aria-label={`${mandir.fullName}, home`}>
          <Image src="/brand/logo.png" alt="" width={72} height={52} unoptimized loading="eager" />
          <span><span className="brand-en">{mandir.name}</span><span>Hindu temple, Nairobi</span></span>
        </Link>
        <button ref={button} type="button" className="menu-button" aria-expanded={open} aria-controls="menu" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
        <nav id="menu" className={open ? "menu open" : "menu"} aria-label="Main">
          {links.map((l) => (
            <Link key={l.href} href={l.href} aria-current={path === l.href ? "page" : undefined}>{l.label}</Link>
          ))}
          <Link href="/donate" className="btn btn-small" aria-current={path === "/donate" ? "page" : undefined}>Donate</Link>
        </nav>
      </div>
    </header>
  );
}
