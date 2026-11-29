import { z } from 'zod';

export const authResponseSchema = z
  .object({
    message: z.string(),
  })
  .meta({
    id: 'AuthResponse',
    description: 'Auth response',
  });

export type TAuthResponse = z.infer<typeof authResponseSchema>;