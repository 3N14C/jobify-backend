import { z } from 'zod';

export const userNameInputSchema = z
  .string()
  .trim()
  .min(1, { error: 'Имя не может быть пустым' })
  .max(255, { error: 'Максимальная длина имени не может превышать 255 символов' });

export const userEmailInputSchema = z
  .string()
  .trim()
  .toLowerCase()
  .pipe(z.email({ error: 'Некорректно введен адрес электронной почты' }));

export const userPasswordInputSchema = z.string().min(6, { error: 'Пароль должен содержать не менее 6 символов' });