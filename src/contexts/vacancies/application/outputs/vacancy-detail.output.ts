import { z } from 'zod';
import { VacancyEntity, vacancyEntitySchema } from '../../domain/entities/vacancy.entity.js';

export const vacancyDetailOutputSchema = z.object({
  id: vacancyEntitySchema.shape.id,
  name: vacancyEntitySchema.shape.name,
  description: vacancyEntitySchema.shape.description,
  location: vacancyEntitySchema.shape.location,
  status: vacancyEntitySchema.shape.status,
  salary: vacancyEntitySchema.shape.salary,
  mode: vacancyEntitySchema.shape.mode,
  types: vacancyEntitySchema.shape.types,
  educations: vacancyEntitySchema.shape.educations,
  categoryId: vacancyEntitySchema.shape.categoryId,
  createdAt: z.iso.datetime(),
});

export type VacancyDetailOutput = z.infer<typeof vacancyDetailOutputSchema>;

export class VacancyDetailOutputMapper {
  static fromDomain(vacancy: VacancyEntity): VacancyDetailOutput {
    return {
      id: vacancy.id,
      name: vacancy.name,
      description: vacancy.description,
      location: vacancy.location,
      salary: vacancy.salary,
      mode: vacancy.mode,
      types: vacancy.types,
      educations: vacancy.educations,
      status: vacancy.status,
      categoryId: vacancy.categoryId,
      createdAt: vacancy.createdAt.toISOString(),
    };
  }
}
