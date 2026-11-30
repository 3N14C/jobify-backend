import { z } from 'zod';
import { createCategoryCommandSchema } from '../../../../application/commands/create-category.command.js';

export const createCategoryRequestSchema = createCategoryCommandSchema;

export type CreateCategoryRequest = z.infer<typeof createCategoryRequestSchema>;
