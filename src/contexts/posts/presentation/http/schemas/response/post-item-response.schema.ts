import { postItemOutputSchema } from '../../../../application/outputs/post-item.output.js';
import { z } from 'zod';

export const postItemResponseSchema = postItemOutputSchema.meta({
  id: 'PostItemResponse',
  description: 'Схема ответа при успешном получении поста',
});

export type PostItemResponse = z.infer<typeof postItemResponseSchema>;