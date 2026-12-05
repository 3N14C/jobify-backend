import { z } from 'zod';
import { PostEntity, postEntitySchema } from '../../domain/entities/post.entity.js';

export const postItemOutputSchema = z.object({
  id: postEntitySchema.shape.id,
  title: postEntitySchema.shape.title,
  description: postEntitySchema.shape.description,
  posterUrl: postEntitySchema.shape.posterUrl,
  tags: postEntitySchema.shape.tags,
  createdAt: z.iso.datetime(),
});

export type PostItemOutput = z.infer<typeof postItemOutputSchema>;

export class PostItemOutputMapper {
  static fromDomain(entity: PostEntity): PostItemOutput {
    return {
      id: entity.id,
      title: entity.title,
      posterUrl: entity.posterUrl,
      description: entity.description,
      createdAt: entity.createdAt.toISOString(),
      tags: entity.tags,
    };
  }
}