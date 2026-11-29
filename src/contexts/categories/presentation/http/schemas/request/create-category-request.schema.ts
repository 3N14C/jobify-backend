import { z } from 'zod';

export const createCategoryRequestSchema = z.object({
  name: z
    .string()
    .nonempty({ error: 'Имя категории не может быть пустым' })
    .max(255, { error: 'Максимальная длина имени не может превышать 255 символов' }),
  logoUrl: z.url({ error: 'Некорректная ссылка на лого' }),
});

export type CreateCategoryRequest = z.infer<typeof createCategoryRequestSchema>;