"use client";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef } from "react";

/** Sent when someone taps the page they are already on, so its tabs go back to the first one. */
export const RESTART = "mandir:restart";
let moved = false;
/** True until the first move to another page, when the page was opened by a refresh. */
export const justRefreshed = () => !moved && (performance.getEntriesByType("navigation")[0] as PerformanceNavigationTiming | undefined)?.type === "reload";

/** Goes to `y` at once. Asks again on the next frames because a flick of the finger on an iPhone can carry on over the first. */
export function jumpTo(y: () => number) {
  const go = () => scrollTo({ top: y(), behavior: "instant" });
  go();
  requestAnimationFrame(() => { go(); requestAnimationFrame(go); });
}

/** Every page opens at its top. Going back still returns to the same place, and links to a section still open there. */
export function StartAtTop() {
  const path = usePathname();
  const last = useRef<string | null>(null);
  const back = useRef(0);
  useLayoutEffect(() => {
    if (last.current === null) {
      last.current = path;
      if (justRefreshed()) jumpTo(() => 0);
      return;
    }
    if (last.current === path) return;
    last.current = path;
    moved = true;
    if (Date.now() - back.current < 1500 || location.hash) return;
    jumpTo(() => 0);
  }, [path]);
  useEffect(() => {
    const onBack = () => { back.current = Date.now(); };
    const onClick = (e: MouseEvent) => {
      if (!(e.target instanceof Element) || e.button || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      const a = e.target.closest<HTMLAnchorElement>("a[href]");
      if (!a || a.target || a.hasAttribute("download") || a.origin !== location.origin || a.hash || a.pathname !== location.pathname) return;
      dispatchEvent(new Event(RESTART));
      jumpTo(() => 0);
    };
    addEventListener("popstate", onBack);
    document.addEventListener("click", onClick);
    return () => { removeEventListener("popstate", onBack); document.removeEventListener("click", onClick); };
  }, []);
  return null;
}
