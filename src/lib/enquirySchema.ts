import { z } from "zod";

export const enquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name."),
  email: z.string().trim().email("Please enter a valid email address."),
  projectType: z.enum(["apartment", "house", "hospitality"], {
    message: "Please choose a project type.",
  }),
  location: z
    .string()
    .trim()
    .min(2, "Please include the city or region of your project."),
  timeline: z.string().trim().min(2, "Please share your approximate timeline."),
  notes: z
    .string()
    .trim()
    .min(
      20,
      "Please share at least a sentence or two about the space (20+ characters).",
    ),
});

export type EnquiryValues = z.infer<typeof enquirySchema>;
export type EnquiryFieldErrors = Partial<Record<keyof EnquiryValues, string>>;

export function validateEnquiry(values: unknown): {
  success: boolean;
  errors: EnquiryFieldErrors;
} {
  const parsed = enquirySchema.safeParse(values);
  if (parsed.success) {
    return { success: true, errors: {} };
  }
  const errors: EnquiryFieldErrors = {};
  for (const issue of parsed.error.issues) {
    const key = issue.path[0] as keyof EnquiryValues | undefined;
    if (key && !errors[key]) {
      errors[key] = issue.message;
    }
  }
  return { success: false, errors };
}
