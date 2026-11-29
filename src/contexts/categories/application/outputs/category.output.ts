import { z } from 'zod';
import { CategoryEntity } from '../../domain/entities/category.entity.js';

export const categoryOutputSchema = z.object({
  id: z.cuid2(),
  name: z.string(),
  logoUrl: z.url(),
});

export type CategoryOutput = z.infer<typeof categoryOutputSchema>;

export class CategoryOutputMapper {
  static fromDomain(category: CategoryEntity): CategoryOutput {
    return {
      id: category.id,
      name: category.name,
      logoUrl: category.logoUrl,
    };
  }
}