import { z } from 'zod';
import { collegeCode, egyptianPhone, password } from './common';

/** A1 Login: students use their college code, staff use their username. */
export const loginSchema = z.object({
  identifier: z.string().trim().min(1, 'Enter your college code or username.'),
  password: z.string().min(1, 'Enter your password.'),
});
export type LoginInput = z.infer<typeof loginSchema>;

/** A2 Student registration (FR-ACC-03): name and level come from University data, not from the form. */
export const registerStudentSchema = z
  .object({
    collegeCode,
    phone: egyptianPhone,
    password,
    confirmPassword: z.string(),
  })
  .refine((d) => d.password === d.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  });
export type RegisterStudentInput = z.infer<typeof registerStudentSchema>;

/** A3 Forgot password. */
export const forgotPasswordSchema = z.object({
  identifier: z.string().trim().min(1, 'Enter your college code or username.'),
});

/** A4 Reset password. */
export const resetPasswordSchema = z
  .object({ password, confirmPassword: z.string() })
  .refine((d) => d.password === d.confirmPassword, {
    path: ['confirmPassword'],
    message: 'Passwords do not match.',
  });
