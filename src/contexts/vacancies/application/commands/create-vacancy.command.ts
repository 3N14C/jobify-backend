import { z } from 'zod';

export const createVacancyCommandSchema = z.object({
  name: z
    .string()
    .trim()
    .nonempty({ error: 'Название вакансии не может быть пустым' })
    .max(255, { error: 'Максимальная длина названия вакансии не может превышать 255 символов' }),
  description: z.string(),
  salary: z.number({ error: 'Зарплата должна быть числом' }),
  mode: z.enum(['REMOTE', 'OFFICE', 'HYBRID'], { error: 'Режим работы должен быть одним из: REMOTE, OFFICE, HYBRID' }),
  status: z.enum(['DRAFT', 'PUBLISHED', 'ARCHIVED'], {
    error: 'Статус вакансии должен быть одним из: DRAFT, PUBLISHED, ARCHIVED',
  }),
  types: z
    .enum(['FULL_TIME', 'PART_TIME', 'INTERNSHIP', 'TEMPORARY', 'CONTRACT'], {
      error: 'Тип работы должен быть одним из: FULL_TIME, PART_TIME, INTERNSHIP, TEMPORARY, CONTRACT',
    })
    .array(),
  educations: z
    .enum(['HIGH_SCHOOL', 'BACHELOR', 'MASTER', 'DOCTORATE'], {
      error: 'Уровень образования должен быть одним из: HIGH_SCHOOL, BACHELOR, MASTER, DOCTORATE',
    })
    .array(),
  location: z.string().trim().nonempty({ error: 'Местоположение не может быть пустым' }),
  categoryId: z.cuid2({ error: 'ID категории должен быть валидным CUID2' }),
});

export type CreateVacancyCommand = z.infer<typeof createVacancyCommandSchema>;