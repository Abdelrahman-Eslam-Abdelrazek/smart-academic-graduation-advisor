// Field rules shared by every form. They mirror the SRS rules and the backend FluentValidation validators.
// The backend is the real check; these only give the user fast feedback.

import { z } from 'zod';

/** Student college code: exactly 8 digits (FR-ACC-03). */
export const collegeCode = z.string().trim().regex(/^\d{8}$/, 'College code must be exactly 8 digits.');

/** Egyptian mobile number: 11 digits starting with 01 (FR-ACC-03). */
export const egyptianPhone = z
  .string()
  .trim()
  .regex(/^01[0125]\d{8}$/, 'Phone must be an 11-digit Egyptian number (e.g. 01012345678).');

/** Password policy (ASP.NET Core Identity defaults used by the backend). */
export const password = z
  .string()
  .min(8, 'Password must be at least 8 characters.')
  .regex(/[A-Z]/, 'Password needs an uppercase letter.')
  .regex(/[a-z]/, 'Password needs a lowercase letter.')
  .regex(/\d/, 'Password needs a number.')
  .regex(/[^A-Za-z0-9]/, 'Password needs a symbol.');

/** Optional WhatsApp link in wa.me format. Empty string is allowed. */
export const whatsAppLink = z
  .string()
  .trim()
  .refine((v) => v === '' || /^https:\/\/wa\.me\/\d{8,15}$/.test(v), 'Use the format https://wa.me/201012345678');

/** Turns a zod error into { field: firstMessage } for showing under each input. */
export function fieldErrors(error: z.ZodError): Record<string, string> {
  const out: Record<string, string> = {};
  for (const issue of error.issues) {
    const key = issue.path.join('.') || '_form';
    out[key] ??= issue.message;
  }
  return out;
}

/** Simple boolean helpers for inline checks. */
export const isValidEgyptianPhone = (v: string) => egyptianPhone.safeParse(v).success;
export const isValidWhatsAppLink = (v: string) => whatsAppLink.safeParse(v).success;
