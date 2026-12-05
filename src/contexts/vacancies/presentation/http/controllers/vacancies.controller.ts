import { Body, Controller, Get, Post } from '@nestjs/common';
import { FindAllVacanciesUseCase } from '../../../application/use-cases/find-all-vacancies.use-case.js';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  VacancyDetailResponse,
  vacancyDetailResponseSchema,
} from '../schemas/response/vacancy-detail-response.schema.js';
import { CreateVacancyUseCase } from '../../../application/use-cases/create-vacancy.use-case.js';
import {
  type CreateVacancyRequest,
  createVacancyRequestSchema,
} from '../schemas/request/create-vacancy-request.schema.js';
import { VacancyItemResponse, vacancyItemResponseSchema } from '../schemas/response/vacancy-item-response.schema.js';
import { FindNewestVacanciesUseCase } from '../../../application/use-cases/find-newest-vacancies.use-case.js';

@Controller({ path: 'vacancies', version: '1' })
export class VacanciesController {
  constructor(
    private readonly findAllUseCase: FindAllVacanciesUseCase,
    private readonly createUseCase: CreateVacancyUseCase,
    private readonly findNewestUseCase: FindNewestVacanciesUseCase,
  ) {}

  @Get()
  @ApiOperation({
    operationId: 'findAllVacancies',
    summary: 'Получение всех вакансий',
  })
  @ApiOkResponse({
    description: 'Список вакансий',
    standardSchema: vacancyItemResponseSchema,
    isArray: true,
  })
  async findAll(): Promise<VacancyItemResponse[]> {
    return this.findAllUseCase.execute();
  }

  @Get('newest')
  @ApiOperation({
    operationId: 'findNewestVacancies',
    summary: 'Получение самых новых вакансий',
  })
  @ApiOkResponse({
    description: 'Список самых новых вакансий',
    standardSchema: vacancyItemResponseSchema,
    isArray: true,
  })
  async findNewest(): Promise<VacancyItemResponse[]> {
    return this.findNewestUseCase.execute();
  }

  @Post()
  @ApiOperation({
    operationId: 'createVacancy',
    summary: 'Создание вакансии',
  })
  @ApiCreatedResponse({
    description: 'Вакансия успешно создана',
    standardSchema: vacancyDetailResponseSchema,
  })
  async create(
    @Body({ schema: createVacancyRequestSchema }) command: CreateVacancyRequest,
  ): Promise<VacancyDetailResponse> {
    return this.createUseCase.execute(command);
  }
}