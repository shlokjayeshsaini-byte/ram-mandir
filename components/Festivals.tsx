import { nb } from "@/lib/nb";
import { festivals } from "@/content/mandir";

/** Today's date in Nairobi, YYYY-MM-DD. */
const nairobiToday = () => new Date(Date.now() + 3 * 3_600_000).toISOString().slice(0, 10);

export function Festivals({ limit }: { limit?: number }) {
  const today = nairobiToday();
  const next = festivals.filter((f) => f.on >= today).slice(0, limit);
  if (!next.length) return <p>The festival dates for the coming year will be announced here. Until then, please follow the mandir on Facebook.</p>;
  return (
    <ul className="festivals">
      {next.map((f) => (
        <li key={f.name}><h3>{f.name}</h3><p className="when">{nb(f.date)}</p><p>{f.note}</p></li>
      ))}
    </ul>
  );
}
