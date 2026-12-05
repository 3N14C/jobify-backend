import { z } from 'zod';

export const messageResponseSchema = z
  .object({
    message: z.string(),
  })
  .meta({
    id: 'MessageResponse',
    description: 'Ответ с сообщением о результате выполнения запроса',
  });

export type MessageResponse = z.infer<typeof messageResponseSchema>;