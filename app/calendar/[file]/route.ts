import { entries } from "@/content/events";
import { calendar } from "@/lib/ics";

export const dynamic = "force-static";
export const dynamicParams = false;
export const generateStaticParams = () => entries.map((e) => ({ file: `${e.slug}.ics` }));

export async function GET(_: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const entry = entries.find((e) => `${e.slug}.ics` === file);
  return entry ? calendar([entry]) : new Response(null, { status: 404 });
}
