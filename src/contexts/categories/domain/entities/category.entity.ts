import { z } from 'zod';

export const categoryEntitySchema = z.object({
  id: z.cuid2(),
  name: z.string(),
  logoUrl: z.url(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type CategoryEntity = z.infer<typeof categoryEntitySchema>;