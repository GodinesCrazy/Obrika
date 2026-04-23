import { z } from "zod";

export const OrderSchema = z.object({
  id: z.string().uuid(),
  customerId: z.string().uuid(),
  providerId: z.string().uuid().optional(),
  categoryId: z.string().uuid(),
  status: z.enum([
    "draft",
    "requested",
    "quoted",
    "accepted",
    "in_progress",
    "completed",
    "cancelled",
    "disputed",
  ]),
  description: z.string().min(10).max(1000),
  address: z.string().min(5).max(200),
  budget: z.number().positive().optional(),
  scheduledAt: z.date().optional(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type Order = z.infer<typeof OrderSchema>;
