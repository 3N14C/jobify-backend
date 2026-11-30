import { z } from 'zod';
import { userEmailInputSchema, userNameInputSchema, userPasswordInputSchema } from '../../api/user-input.schemas.js';

export const createUserCommandSchema = z.object({
  name: userNameInputSchema,
  email: userEmailInputSchema,
  password: userPasswordInputSchema,
});

export type CreateUserCommand = z.infer<typeof createUserCommandSchema>;
