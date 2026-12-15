"use client";
import { useEffect, useId, useRef, useState, type ReactNode } from "react";

/**
 * On a phone, shows one section at a time with a row of tabs, so nobody has to
 * scroll through a long page. On larger screens, and without JavaScript, every
 * section is simply shown. Each child must be a <section id="..."> of a tab.
 */
export function PageTabs({ tabs, children }: { tabs: [string, string][]; children: ReactNode }) {
  const key = `t${useId().replace(/[^a-z0-9]/gi, "")}`;
  const [active, setActive] = useState<string | null>(null);
  const box = useRef<HTMLDivElement>(null);
  const ids = tabs.map(([id]) => id).join(" ");
  useEffect(() => {
    const known = ids.split(" ");
    const read = (first: boolean) => {
      const target = document.getElementById(location.hash.slice(1));
      const section = target && known.find((id) => document.getElementById(id)?.contains(target));
      if (section) {
        setActive(section);
        requestAnimationFrame(() => requestAnimationFrame(() => target.scrollIntoView({ block: "start", behavior: "instant" })));
      } else if (first) setActive(known[0]);
    };
    // Run after hydration so the server and first client render agree.
    const id = requestAnimationFrame(() => read(true));
    const onHash = () => read(false);
    addEventListener("hashchange", onHash);
    return () => { cancelAnimationFrame(id); removeEventListener("hashchange", onHash); };
  }, [ids]);
  function pick(id: string) {
    setActive(id);
    history.replaceState(history.state, "", `#${id}`);
    const top = box.current?.getBoundingClientRect().top ?? 0;
    const head = parseInt(getComputedStyle(document.documentElement).getPropertyValue("--head")) || 76;
    if (top < head) scrollBy({ top: top - head, behavior: "instant" });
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
