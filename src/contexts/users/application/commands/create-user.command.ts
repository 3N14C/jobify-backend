import { z } from 'zod';

export const createUserCommandSchema = z.object({
  name: z.string().max(255).nonempty({ error: 'Имя не может быть пустым' }),
  email: z.email({ error: 'Некорректно введен адрес электронной почты' }).trim(),
  password: z.string().min(6, { error: 'Пароль должен содержать не менее 6 символов' }),
});

export type CreateUserCommand = z.infer<typeof createUserCommandSchema>;