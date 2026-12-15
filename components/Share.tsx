export function ShareWhatsApp({ text, className = "btn btn-line" }: { text: string; className?: string }) {
  return <a className={className} href={`https://wa.me/?text=${encodeURIComponent(text)}`} target="_blank" rel="noopener">Share on WhatsApp</a>;
}
