import { z } from 'zod';

export const categoryResponseSchema = z
  .object({
    id: z.cuid2().meta({ description: 'CUID категории' }),
    name: z.string().meta({ description: 'Название категории' }),
    logoUrl: z.url().meta({ description: 'Ссылка на лого категории' }),
  })
  .meta({
    id: 'CategoryResponse',
    description: 'Модель ответа Категории',
  });

export type CategoryResponse = z.infer<typeof categoryResponseSchema>;