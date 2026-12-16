import { project } from "./retirement-home";

/**
 * The donation tracker. To update it, set `raised` (in shillings) and `asOf` from
 * the mandir's own records, for example raised: 25_000_000, asOf: "31 January 2027".
 * While `raised` is null the page says the total will follow, and shows no figure.
 */
export const tracker: { name: string; goal: number; raised: number | null; asOf: string | null } = {
  name: project.name,
  goal: 1_000_000_000,
  raised: null,
  asOf: null,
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
