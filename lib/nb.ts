/** Keeps times and dates in one piece, so a line never ends "7:00" and starts "pm". */
export const nb = (s: string) =>
  s
    .replace(/(\d) (am|pm|noon)\b/g, "$1 $2")
    .replace(/(\d) (January|February|March|April|May|June|July|August|September|October|November|December)( \d{4})?/g, (_, d, m, y = "") => `${d} ${m}${y.replace(" ", " ")}`)
    .replace(/(\d) to (\d)/g, "$1 to $2");
