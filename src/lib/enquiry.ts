import { z } from "zod";
import { KINDS } from "@/content/kinds";

const text = (least: number, most: number, missing: string) => z.string().trim().min(least, missing).max(most, `Please keep this under ${most} characters.`);

export const enquiry = z.object({
  name: text(2, 100, "Enter your name."),
  email: z.string().trim().max(200, "Please keep this under 200 characters.").pipe(z.email("Enter an email address, like name@example.com.")),
  kind: z.enum(Object.keys(KINDS) as [keyof typeof KINDS, ...(keyof typeof KINDS)[]], { error: "Choose what it is." }),
  place: text(2, 100, "Enter the town or city."),
  start: text(2, 100, "Say roughly when you'd like to start."),
  about: text(20, 2000, "Tell us a little more: at least one sentence."),
});

export const FIELDS = ["name", "email", "kind", "place", "start", "about"] as const satisfies readonly (keyof z.infer<typeof enquiry>)[];
export type Field = (typeof FIELDS)[number];
export type Values = Record<Field, string>;

/** The email that a real studio would get. */
export type Letter = { from: string; subject: string; lines: [label: string, value: string][]; about: string };

export type Result = { step: "write" } | { step: "correct"; values: Values; errors: Partial<Record<Field, string>> } | { step: "done"; letter: Letter };

export function readEnquiry(form: FormData): Result {
  // The cut comes first, so that nobody can make the page repeat a huge text.
  const values = Object.fromEntries(FIELDS.map((f) => [f, String(form.get(f) ?? "").slice(0, 3000)])) as Values;
  const parsed = enquiry.safeParse(values);
  if (!parsed.success) {
    const errors: Partial<Record<Field, string>> = {};
    for (const { path, message } of parsed.error.issues) errors[path[0] as Field] ??= message;
    return { step: "correct", values, errors };
  }
  const { name, email, kind, place, start, about } = parsed.data;
  const oneLine = (s: string) => s.replace(/\s+/g, " ");
  return { step: "done", letter: { from: `${oneLine(name)} <${email}>`, subject: `${KINDS[kind]} in ${oneLine(place)}`, lines: [["What", KINDS[kind]], ["Where", oneLine(place)], ["Start", oneLine(start)]], about } };
}
