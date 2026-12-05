import { z } from 'zod';

export const vacancyEntitySchema = z.object({
  id: z.cuid2(),
  name: z.string(),
  description: z.string().nullable(),
  location: z.string(),
  salary: z.number(),

  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED']),

  mode: z.enum(['REMOTE', 'OFFICE', 'HYBRID']),

  types: z.enum(['FULL_TIME', 'PART_TIME', 'INTERNSHIP', 'TEMPORARY', 'CONTRACT']).array(),

  educations: z.enum(['HIGH_SCHOOL', 'BACHELOR', 'MASTER', 'DOCTORATE']).array(),

  categoryId: z.cuid2(),
  createdAt: z.date(),
  updatedAt: z.date(),
});

export type VacancyEntity = z.infer<typeof vacancyEntitySchema>;