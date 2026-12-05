import { z } from 'zod';

export const createPostCommandSchema = z.object({
  title: z
    .string()
    .nonempty({ error: 'Заголовок не может быть пустым' })
    .max(255, { error: 'Заголовок не может быть длиннее 255 символов' }),
  description: z.string().nonempty({ error: 'Описание не может быть пустым' }),
  posterUrl: z.url({ error: 'Неверный формат URL' }),
  tags: z
    .enum(['CAREER', 'SKILLS', 'FREELANCING', 'JOB_MARKET', 'RESUME_INTERVIEW'], {
      error: 'Тег должен быть одним из: CAREER, SKILLS, FREELANCING, JOB_MARKET, RESUME_INTERVIEW',
    })
    .array(),
});

export type CreatePostCommand = z.infer<typeof createPostCommandSchema>;