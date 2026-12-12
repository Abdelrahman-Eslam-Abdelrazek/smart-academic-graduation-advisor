import { z } from 'zod';
import { SPECIALIZATIONS } from '@/types/common';
import { egyptianPhone, whatsAppLink } from './common';

/** A5 Profile — the fields a student may edit (FR-ACC-04). Name, code and level are read-only. */
export const studentProfileSchema = z.object({
  phone: egyptianPhone,
  graduationTarget: z.enum(['3', '3.5', '4']),
  summerPreference: z.boolean(),
  specializationInterests: z.array(z.enum(SPECIALIZATIONS)),
  whatsAppLink,
});
export type StudentProfileInput = z.infer<typeof studentProfileSchema>;

/** Staff can only change their phone. */
export const staffProfileSchema = z.object({ phone: egyptianPhone });
