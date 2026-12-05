import { z } from 'zod';
import { VacancyEntity, vacancyEntitySchema } from '../../domain/entities/vacancy.entity.js';

export const vacancyItemOutputSchema = z.object({
  id: vacancyEntitySchema.shape.id,
  name: vacancyEntitySchema.shape.name,
  types: vacancyEntitySchema.shape.types,
  location: vacancyEntitySchema.shape.location,
  salary: vacancyEntitySchema.shape.salary,
  createdAt: z.iso.datetime(),
});

export type VacancyItemOutput = z.infer<typeof vacancyItemOutputSchema>;

export class VacancyItemOutputMapper {
  static fromDomain(vacancy: VacancyEntity): VacancyItemOutput {
    return {
      id: vacancy.id,
      name: vacancy.name,
      types: vacancy.types,
      location: vacancy.location,
      salary: vacancy.salary,
      createdAt: vacancy.createdAt.toISOString(),
    };
  }
}
