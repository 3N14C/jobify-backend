import { vacancyDetailOutputSchema } from '../../../../application/outputs/vacancy-detail.output.js';
import { z } from 'zod';

export const vacancyDetailResponseSchema = vacancyDetailOutputSchema.meta({
  id: 'VacancyDetailResponse',
  description: 'Схема ответа для вакансии',
});

export type VacancyDetailResponse = z.infer<typeof vacancyDetailResponseSchema>;