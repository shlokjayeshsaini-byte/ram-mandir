import { z } from "zod";

export const topics = [
  "Visiting the mandir",
  "Ram Katha, January 2027",
  "Retirement home",
  "Yoga, Reiki and community events",
  "Satsang or puja at home",
  "Halls",
  "Volunteering and seva",
  "Donations",
  "Something else",
] as const;

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(120, "Use 120 characters or fewer."),
  email: z.string().trim().pipe(z.email("Enter an email address like name@example.com.")),
  phone: z.string().trim().max(40, "Use 40 characters or fewer.").default(""),
  topic: z.enum(topics, "Choose a subject."),
  message: z.string().trim().min(10, "Write at least 10 characters.").max(4000, "Use 4,000 characters or fewer."),
  website: z.string().default(""),
});
export type ContactField = "name" | "email" | "phone" | "topic" | "message";

export function fieldErrors(error: z.ZodError): Partial<Record<ContactField, string>> {
  const out: Partial<Record<ContactField, string>> = {};
  for (const i of error.issues) {
    const k = i.path[0] as ContactField;
    out[k] ??= i.message;
  }
  return out;
}
