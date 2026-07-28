import { z } from "zod";

/**
 * The contact form schema (§8.2). Validated on the server inside the action;
 * the client also uses native required/type=email for the cheap first pass.
 * zod v4 — top-level z.email().
 */
export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Tell me your name.")
    .max(120)
    // No CR/LF — `name` flows into the email subject header.
    .regex(/^[^\r\n]+$/, "That name doesn't look right."),
  email: z.email("That email doesn't look right.").max(200),
  building: z
    .string()
    .trim()
    .min(1, "Say a line about what you're building.")
    .max(2000),
  budget: z.string().trim().max(40).optional(),
});

export type ContactInput = z.infer<typeof contactSchema>;
