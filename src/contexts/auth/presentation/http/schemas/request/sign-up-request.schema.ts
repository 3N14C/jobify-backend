import { z } from 'zod';
import { signUpCommandSchema } from '../../../../application/commands/sign-up.command.js';

export const signUpRequestSchema = signUpCommandSchema;

export type TSignUpRequest = z.infer<typeof signUpRequestSchema>;
