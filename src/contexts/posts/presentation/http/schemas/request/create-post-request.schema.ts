import { z } from 'zod';
import { createPostCommandSchema } from '../../../../application/commands/create-post.command.js';

export const createPostRequestSchema = createPostCommandSchema.meta({
  id: 'CreatePostRequest',
  description: 'Схема запроса на создание нового поста',
});

export type CreatePostRequest = z.infer<typeof createPostRequestSchema>;