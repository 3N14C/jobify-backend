import { Injectable } from '@nestjs/common';
import { VacanciesPort } from '../ports/vacancies.port.js';
import { VacancyDetailOutput, VacancyDetailOutputMapper } from '../outputs/vacancy-detail.output.js';
import { CreateVacancyCommand } from '../commands/create-vacancy.command.js';

@Injectable()
export class CreateVacancyUseCase {
  constructor(private readonly port: VacanciesPort) {}

  async execute(command: CreateVacancyCommand): Promise<VacancyDetailOutput> {
    const vacancy = await this.port.create(command);

    return VacancyDetailOutputMapper.fromDomain(vacancy);
  }
}