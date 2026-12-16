import type { DonorTier } from "@/content/donors";

/** `list` keeps the addresses of two lists on one page apart. */
export function Tiers({ tiers, list }: { tiers: DonorTier[]; list: string }) {
  return (
    <div className="tiers">
      {tiers.map((t) => (
        <section key={t.id} className={`tier tier-${t.id}`} aria-labelledby={`${list}-${t.id}`}>
          <div><h3 id={`${list}-${t.id}`}>{t.title}</h3>{t.about ? <p>{t.about}</p> : null}</div>
          {t.donors.length ? <ul>{t.donors.map((d) => <li key={d.name}><b>{d.name}</b>{d.note ? <span>{d.note}</span> : null}</li>)}</ul> : <p className="tier-soon">Names to be announced</p>}
        </section>
      ))}
    </div>
  );
}
