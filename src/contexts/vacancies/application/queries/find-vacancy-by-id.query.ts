import { z } from 'zod';

export const findVacancyByIdQuerySchema = z.cuid2({ error: 'ID вакансии должен быть валидным CUID2' });

export type FindVacancyByIdQuery = z.infer<typeof findVacancyByIdQuerySchema>;