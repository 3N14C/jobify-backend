import { Injectable } from '@nestjs/common';
import { VacanciesPort } from '../ports/vacancies.port.js';
import { VacancyItemOutput, VacancyItemOutputMapper } from '../outputs/vacancy-item.output.js';

@Injectable()
export class FindAllVacanciesUseCase {
  constructor(private readonly port: VacanciesPort) {}

  async execute(): Promise<VacancyItemOutput[]> {
    const categories = await this.port.findAll();

    return categories.map(VacancyItemOutputMapper.fromDomain);
  }
}