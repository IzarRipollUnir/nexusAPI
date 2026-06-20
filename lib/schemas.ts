import { z } from 'zod';

export const ItemFiltersSchema = z.object({
  type: z.enum(['book', 'magazine']).optional(),
  year: z.coerce.number().int().positive().optional(),
  categoryId: z.coerce.number().int().positive().optional(),
  q: z.string().trim().min(1).optional(),
  author: z.string().trim().min(1).optional(),
  priceMax: z.coerce.number().positive().optional(),
  limit: z.coerce.number().int().positive().max(100).optional(),
  days: z.coerce.number().int().positive().max(3650).optional(),
});

export const PurchaseItemSchema = z.object({
  itemId: z.coerce.number().int().positive(),
  quantity: z.coerce.number().int().positive(),
});

export const PurchaseSchema = z.object({
  userId: z.coerce.number().int().positive(),
  items: z.array(PurchaseItemSchema).min(1),
});

export const ReservationSchema = z
  .object({
    userId: z.coerce.number().int().positive(),
    spaceId: z.coerce.number().int().positive(),
    startTime: z.string().datetime(),
    endTime: z.string().datetime(),
  })
  .refine((data) => new Date(data.endTime) > new Date(data.startTime), {
    message: 'endTime debe ser posterior a startTime',
    path: ['endTime'],
  });
