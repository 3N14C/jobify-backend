import { z } from 'zod';
import {
  userEmailInputSchema,
  userNameInputSchema,
  userPasswordInputSchema,
} from '../../../users/api/user-input.schemas.js';

export const signUpCommandSchema = z.object({
  name: userNameInputSchema,
  email: userEmailInputSchema,
  password: userPasswordInputSchema,
});

export type ISignUpCommand = z.infer<typeof signUpCommandSchema>;
