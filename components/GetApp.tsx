"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import { nativeApp } from "@/content/app";

type InstallEvent = Event & { prompt: () => Promise<void> };
let saved: InstallEvent | null = null;
const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => { listeners.add(cb); return () => { listeners.delete(cb); }; };

/** Registers the service worker and keeps Android's install prompt for later. */
export function AppSetup() {
  const path = usePathname();
  // Moving between pages does not load a full page, so keep a copy for offline use here.
  useEffect(() => {
    if (process.env.NODE_ENV !== "production" || !("caches" in window) || !navigator.onLine) return;
    const id = setTimeout(() => { caches.open("pages-v1").then((c) => c.add(path)).catch(() => {}); }, 1500);
    return () => clearTimeout(id);
  }, [path]);
  useEffect(() => {
    const keep = (e: Event) => { e.preventDefault(); saved = e as InstallEvent; listeners.forEach((l) => l()); };
    const done = () => { saved = null; listeners.forEach((l) => l()); };
    addEventListener("beforeinstallprompt", keep);
    addEventListener("appinstalled", done);
    if ("serviceWorker" in navigator && process.env.NODE_ENV === "production") navigator.serviceWorker.register("/sw.js").catch(() => {});
    return () => { removeEventListener("beforeinstallprompt", keep); removeEventListener("appinstalled", done); };
  }, []);
  return null;
}

const ua = () => navigator.userAgent;
const device = () => (/iPhone|iPad|iPod/.test(ua()) || (/Macintosh/.test(ua()) && navigator.maxTouchPoints > 1) ? "ios" : /Android/.test(ua()) ? "android" : "other");

export function GetAppButton({ className = "btn" }: { className?: string }) {
  const ready = useSyncExternalStore(subscribe, () => saved, () => null);
  const kind = useSyncExternalStore(subscribe, device, () => "other");
  const store = kind === "ios" ? nativeApp.appStoreUrl : kind === "android" ? nativeApp.playStoreUrl : null;
  if (store) return <a className={className} href={store}>Get the app</a>;
  if (ready) return <button type="button" className={className} onClick={() => { void ready.prompt(); }}>Install the app</button>;
  return <Link className={className} href="/app">Get the app</Link>;
}

/** Shown on phones only, and never inside the installed app. */
export function GetAppCard() {
  const [shut, setShut] = useState(false);
  if (shut) return null;
  return (
    <aside className="get-app" aria-label="Get the app">
      <div className="wrap">
        <Image src="/icons/icon-192.png" alt="" width={64} height={64} unoptimized />
        <p><b>The mandir on your phone</b>Darshan, the calendar and photographs, always with you.</p>
        <GetAppButton />
        <button type="button" className="get-app-no" onClick={() => setShut(true)}>Not now</button>
      </div>
    </aside>
  );
}
