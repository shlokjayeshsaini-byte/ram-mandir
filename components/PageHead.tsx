export function PageHead({ title, lead }: { title: string; lead: string }) {
  return (
    <div className="page-head">
      <div className="wrap">
        <h1>{title}</h1>
        <p>{lead}</p>
      </div>
    </div>
  );
}
