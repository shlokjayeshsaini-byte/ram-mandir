"use client";
import { useState } from "react";

export function CopyValue({ value, label, hide }: { value: string; label: string; hide?: boolean }) {
  const [state, setState] = useState<"idle" | "copied" | "failed">("idle");
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setState("copied");
    } catch {
      setState("failed");
    }
    setTimeout(() => setState("idle"), 2500);
  }
  return (
    <span className="copy">
      {hide ? null : <span className="copy-value">{value}</span>}
      <button type="button" onClick={copy} aria-label={`Copy ${label}`}>
        <span aria-live="polite">{state === "copied" ? "Copied" : state === "failed" ? "Select and copy" : hide ? `Copy ${label}` : "Copy"}</span>
      </button>
    </span>
  );
}
