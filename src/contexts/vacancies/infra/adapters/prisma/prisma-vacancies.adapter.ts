import { Injectable } from '@nestjs/common';
import { VacanciesPort } from '../../../application/ports/vacancies.port.js';
import { PrismaService } from '../../../../../shared/infra/prisma/prisma.service.js';
import { CreateVacancyCommand } from '../../../application/commands/create-vacancy.command.js';
import { VacancyEntity } from '../../../domain/entities/vacancy.entity.js';
import { FindVacancyByIdQuery } from '../../../application/queries/find-vacancy-by-id.query.js';

@Injectable()
export class PrismaVacanciesAdapter implements VacanciesPort {
  constructor(private readonly prisma: PrismaService) {}

  create(command: CreateVacancyCommand): Promise<VacancyEntity> {
    return this.prisma.vacancy.create({
      data: command,
    });
  }

  findAll(): Promise<VacancyEntity[]> {
    return this.prisma.vacancy.findMany();
  }

  findById(id: FindVacancyByIdQuery): Promise<VacancyEntity | null> {
    return this.prisma.vacancy.findUnique({
      where: { id: id },
    });
  }

  findNewest(): Promise<VacancyEntity[]> {
    return this.prisma.vacancy.findMany({
      where: {
        createdAt: {
          gte: new Date(Date.now() - 24 * 60 * 60 * 1000),
        },
      },
    });
  }
}
