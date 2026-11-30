import { z } from 'zod';
import { userEmailInputSchema, userPasswordInputSchema } from '../../../users/api/user-input.schemas.js';

export const signInCommandSchema = z.object({
  email: userEmailInputSchema,
  password: userPasswordInputSchema,
});

export type ISignInCommand = z.infer<typeof signInCommandSchema>;
