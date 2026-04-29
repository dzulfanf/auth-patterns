import { z } from "zod";

export const emailPasswordSchema = z.object({
  email: z.string().email("Enter a valid email address"),
  password: z
    .string()
    .min(8, "Password must be at least 8 characters")
    .regex(/[A-Z]/, "Password must contain at least one uppercase letter")
    .regex(/[a-z]/, "Password must contain at least one lowercase letter")
    .regex(/[0-9]/, "Password must contain at least one number"),
});

export const emailOnlySchema = z.object({
  email: z.string().email("Enter a valid email address"),
});

export const codeSchema = z.object({
  code: z
    .string()
    .length(6, "Code must be 6 digits")
    .regex(/^\d{6}$/, "Code must contain only digits"),
});

export type EmailPasswordInput = z.infer<typeof emailPasswordSchema>;
export type EmailOnlyInput = z.infer<typeof emailOnlySchema>;
export type CodeInput = z.infer<typeof codeSchema>;
