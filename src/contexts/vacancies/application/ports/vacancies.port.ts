import { CreateVacancyCommand } from '../commands/create-vacancy.command.js';
import { VacancyEntity } from '../../domain/entities/vacancy.entity.js';
import { FindVacancyByIdQuery } from '../queries/find-vacancy-by-id.query.js';

export abstract class VacanciesPort {
  abstract create(command: CreateVacancyCommand): Promise<VacancyEntity>;
  abstract findAll(): Promise<VacancyEntity[]>;
  abstract findNewest(): Promise<VacancyEntity[]>;
  abstract findById(id: FindVacancyByIdQuery): Promise<VacancyEntity | null>;
}