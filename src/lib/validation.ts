import { z } from "zod";

export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please add your name.").max(100),
  email: z.string().email("That email doesn't look right.").max(200),
  project_type: z
    .enum(["Brand", "Website", "Custom Development", "SaaS", "Other"])
    .optional(),
  message: z
    .string()
    .trim()
    .min(1, "A line or two about the project helps.")
    .max(4000),
  // Honeypot — real users never fill this; bots do.
  company: z.string().max(0).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
