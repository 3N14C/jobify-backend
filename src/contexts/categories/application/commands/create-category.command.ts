import { z } from 'zod';

export const createCategoryCommandSchema = z.object({
  name: z
    .string()
    .trim()
    .nonempty({ error: 'Имя категории не может быть пустым' })
    .max(255, { error: 'Максимальная длина имени не может превышать 255 символов' }),
  logoUrl: z.url({ error: 'Некорректная ссылка на лого' }),
});

export type CreateCategoryCommand = z.infer<typeof createCategoryCommandSchema>;
