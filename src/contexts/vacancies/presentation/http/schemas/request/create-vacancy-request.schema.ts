import { createVacancyCommandSchema } from '../../../../application/commands/create-vacancy.command.js';
import { z } from 'zod';

export const createVacancyRequestSchema = createVacancyCommandSchema;

export type CreateVacancyRequest = z.infer<typeof createVacancyRequestSchema>;