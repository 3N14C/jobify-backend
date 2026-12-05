import { Module } from '@nestjs/common';
import { VacanciesController } from './presentation/http/controllers/vacancies.controller.js';
import { FindAllVacanciesUseCase } from './application/use-cases/find-all-vacancies.use-case.js';
import { VacanciesPort } from './application/ports/vacancies.port.js';
import { PrismaVacanciesAdapter } from './infra/adapters/prisma/prisma-vacancies.adapter.js';
import { CreateVacancyUseCase } from './application/use-cases/create-vacancy.use-case.js';
import { FindNewestVacanciesUseCase } from './application/use-cases/find-newest-vacancies.use-case.js';

@Module({
  providers: [
    FindAllVacanciesUseCase,
    CreateVacancyUseCase,
    FindNewestVacanciesUseCase,
    {
      provide: VacanciesPort,
      useClass: PrismaVacanciesAdapter,
    },
  ],
  controllers: [VacanciesController],
})
export class VacanciesModule {}