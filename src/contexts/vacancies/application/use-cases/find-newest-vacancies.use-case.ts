import { Injectable } from '@nestjs/common';
import { VacanciesPort } from '../ports/vacancies.port.js';
import { VacancyItemOutput, VacancyItemOutputMapper } from '../outputs/vacancy-item.output.js';

@Injectable()
export class FindNewestVacanciesUseCase {
  constructor(private readonly port: VacanciesPort) {}

  async execute(): Promise<VacancyItemOutput[]> {
    const vacancies = await this.port.findNewest();

    return vacancies.map(VacancyItemOutputMapper.fromDomain);
  }
}