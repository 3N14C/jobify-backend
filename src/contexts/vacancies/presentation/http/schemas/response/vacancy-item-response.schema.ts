import { z } from 'zod';
import { vacancyItemOutputSchema } from '../../../../application/outputs/vacancy-item.output.js';

export const vacancyItemResponseSchema = vacancyItemOutputSchema.meta({
  id: 'VacancyItemResponse',
  description: 'Схема ответа для элемента вакансии',
});

export type VacancyItemResponse = z.infer<typeof vacancyItemResponseSchema>;