import { z } from 'zod';

const dateOnly = z.string().regex(/^\d{4}-\d{2}-\d{2}$/, 'Enter a valid date.');
export const bookingSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.').max(80),
  email: z.string().trim().email('Enter a valid email address.').max(160),
  phone: z.string().trim().max(30).optional().or(z.literal('')),
  checkIn: dateOnly,
  checkOut: dateOnly,
  adults: z.coerce.number().int().min(1).max(8),
  children: z.coerce.number().int().min(0).max(6),
  room: z.enum(['Any available suite', 'Forest View Suite', 'Private Pool Villa', 'The Aurel Residence']),
  message: z.string().trim().max(1200).optional().or(z.literal('')),
  website: z.string().max(200).optional() // honeypot; real visitors leave this blank
}).superRefine((data, ctx) => {
  const inDate = new Date(`${data.checkIn}T00:00:00Z`);
  const outDate = new Date(`${data.checkOut}T00:00:00Z`);
  const today = new Date(); today.setUTCHours(0, 0, 0, 0);
  if (inDate < today) ctx.addIssue({ code: 'custom', path: ['checkIn'], message: 'Check-in cannot be in the past.' });
  if (outDate <= inDate) ctx.addIssue({ code: 'custom', path: ['checkOut'], message: 'Check-out must be after check-in.' });
});
export type BookingInput = z.infer<typeof bookingSchema>;
