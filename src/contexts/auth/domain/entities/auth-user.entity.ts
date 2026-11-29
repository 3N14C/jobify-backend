import { z } from 'zod';

export const authUserEntitySchema = z.object({
  id: z.cuid2(),
  name: z.string(),
  email: z.email(),
});

export type TAuthUserEntity = z.infer<typeof authUserEntitySchema>;

export const authUserCredentialsSchema = z.object({
  id: z.cuid2(),
  email: z.email(),
  hashedPassword: z.string(),
});

export type TAuthUserCredentials = z.infer<typeof authUserCredentialsSchema>;