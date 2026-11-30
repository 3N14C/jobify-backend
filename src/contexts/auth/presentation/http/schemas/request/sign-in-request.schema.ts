import { z } from 'zod';
import { signInCommandSchema } from '../../../../application/commands/sign-in.command.js';

export const signInRequestSchema = signInCommandSchema;

export type TSignInRequest = z.infer<typeof signInRequestSchema>;
