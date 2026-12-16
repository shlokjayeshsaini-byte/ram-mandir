import { centre } from "@/content/photos";
import { Photo } from "./Photo";

/** The architects' picture of the proposed building. */
export function Centre({ preload }: { preload?: boolean }) {
  return (
    <figure className="centre">
      <Photo src={centre.src} alt={centre.alt} width={centre.width} height={centre.height} sizes="(max-width: 900px) 100vw, 600px" preload={preload} />
      <figcaption>Architects&apos; impression, November 2026</figcaption>
    </figure>
  );
}
