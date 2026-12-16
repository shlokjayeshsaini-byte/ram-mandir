import { project } from "./retirement-home";

/**
 * The donation tracker. Add each amount the mandir records for the senior home, in
 * shillings, and change `asOf` to the date of the update. The total adds itself up.
 * With no entries the page says the total will follow, and shows no figure.
 */
const entries: { from: string; amount: number }[] = [
  { from: "Dr Umesh Chandra Saini & Krishna Saini", amount: 100_000_000 },
  { from: "Jayesh & Shalya Saini", amount: 100_000_000 },
  { from: "Sale of the mandir’s former apartments", amount: 130_000_000 },
];

export const tracker = {
  name: project.name,
  goal: 1_000_000_000,
  raised: entries.length ? entries.reduce((sum, e) => sum + e.amount, 0) : null,
  asOf: "16 December 2026" as string | null,
  entries,
};

/** The building, lowest level first: three basements, two ground floors and eleven floors. */
export const levels: { kind: string; label?: string }[] = [
  { kind: "parking", label: "Basement parking" }, { kind: "parking" }, { kind: "parking" },
  { kind: "ground" }, { kind: "ground", label: "Temple extension" }, { kind: "ground", label: "Halls" },
  { kind: "care", label: "Medical centre" },
  { kind: "homes" }, { kind: "homes" }, { kind: "homes" }, { kind: "homes", label: "Homes for elders" }, { kind: "homes" }, { kind: "homes" }, { kind: "homes" }, { kind: "homes" },
  { kind: "garden", label: "Roof garden" },
];

export function kes(n: number): string {
  const short = (d: number, w: string) => `KES\u00a0${(n / d).toLocaleString("en-KE", { maximumFractionDigits: 2 })}\u00a0${w}`;
  return n >= 1e9 ? short(1e9, "billion") : n >= 1e6 ? short(1e6, "million") : `KES\u00a0${n.toLocaleString("en-KE")}`;
}
