import { z } from 'zod';

export const postEntitySchema = z.object({
  id: z.cuid2(),
  title: z.string(),
  description: z.string(),
  posterUrl: z.url(),
  tags: z.enum(['CAREER', 'SKILLS', 'FREELANCING', 'JOB_MARKET', 'RESUME_INTERVIEW']).array(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type PostEntity = z.infer<typeof postEntitySchema>;