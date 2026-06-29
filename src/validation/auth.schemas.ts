import { z } from 'zod';
import { phone } from './user.schemas';

export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string(),
});

export const registerSchema = z.object({
  email: z
    .string()
    .nonempty({ message: 'Email is required' })
    .email({ message: 'Invalid email' }),
  password: z
    .string()
    .nonempty({ message: 'Password is required' })
    .min(6, {
      message: 'Password must be at least 6 characters',
    })
    .max(32, {
      message: 'Password must be at most 32 characters',
    }),
  fullName: z
    .string()
    .nonempty({ message: 'Full name is required' })
    .min(3, {
      message: 'Full name must be at least 3 characters',
    })
    .max(32, {
      message: 'Full name must be at most 32 characters',
    }),
  phone: phone.nonempty({ message: 'Phone number is required' }),
});

export type LoginData = z.infer<typeof loginSchema>;
export type RegisterSchema = z.infer<typeof registerSchema>;
