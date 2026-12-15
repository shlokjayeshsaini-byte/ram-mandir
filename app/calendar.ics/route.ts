import { entries } from "@/content/events";
import { calendar } from "@/lib/ics";
export const dynamic = "force-static";
export const GET = () => calendar(entries);
