import { z } from 'zod';

export const phone = z
  .string()
  .regex(/^([+]?[\s0-9]+)?(\d{3}|[(]?[0-9]+[)])?([-]?[\s]?[0-9])+$/, 'invalid');

export const changeDefaultDeliveryDetails = z.object({
  address: z.string().optional(),
  phone: phone.optional(),
});
