"use client";
import { jumpTo, justRefreshed, RESTART } from "./StartAtTop";
import { useEffect, useLayoutEffect, useId, useRef, useState, type ReactNode } from "react";

/**
 * On a phone, shows one section at a time with a row of tabs, so nobody has to
 * scroll through a long page. On larger screens, and without JavaScript, every
 * section is simply shown. Each child must be a <section id="..."> of a tab.
 */
export function PageTabs({ tabs, children }: { tabs: [string, string][]; children: ReactNode }) {
  const key = `t${useId().replace(/[^a-z0-9]/gi, "")}`;
  const [active, setActive] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const picked = useRef(0);
  const [taps, setTaps] = useState(0);
  const ids = tabs.map(([id]) => id).join(" ");
  useEffect(() => {
    const known = ids.split(" ");
    const read = (first: boolean) => {
      const target = document.getElementById(location.hash.slice(1));
      const section = target && known.find((id) => document.getElementById(id)?.contains(target));
      if (section) {
        setActive(section);
        if (first && justRefreshed()) return;
        requestAnimationFrame(() => requestAnimationFrame(() => target.scrollIntoView({ block: "start", behavior: "instant" })));
      } else if (first) setActive(known[0]);
    };
    // Run after hydration so the server and first client render agree.
    const id = requestAnimationFrame(() => read(true));
    const onHash = () => read(false);
    const restart = () => setActive(known[0]);
    addEventListener("hashchange", onHash);
    addEventListener(RESTART, restart);
    return () => { cancelAnimationFrame(id); removeEventListener("hashchange", onHash); removeEventListener(RESTART, restart); };
  }, [ids]);
  // Once the chosen section is on screen, start it from its own top, just under the tabs.
  useLayoutEffect(() => {
    if (picked.current === taps) return;
    picked.current = taps;
    const head = document.querySelector("header")?.getBoundingClientRect().height ?? 76;
    const start = () => (box.current?.getBoundingClientRect().top ?? 0) + scrollY - head;
    if (scrollY > start()) jumpTo(start);
  }, [taps]);
  function pick(id: string) {
    setActive(id);
    setTaps((n) => n + 1);
    history.replaceState(history.state, "", `#${id}`);
  }
  return (
    <div ref={box} data-tabs={key}>
      {active ? <style>{`@media (max-width: 760px) { [data-tabs="${key}"] > section:not(#${active}) { display: none; } }`}</style> : null}
      <div className="tabs" role="group" aria-label="Choose a section">
        {tabs.map(([id, label]) => <button key={id} type="button" aria-pressed={active === id} onClick={() => pick(id)}>{label}</button>)}
      </div>
      {children}
    </div>
  );
}
