import { Body, Controller, Get, Post } from '@nestjs/common';
import { FindAllCategoriesUseCase } from '../../../application/use-cases/find-all-categories.use-case.js';
import { CreateCategoryUseCase } from '../../../application/use-cases/create-category.use-case.js';
import { CategoryOutput } from '../../../application/outputs/category.output.js';
import { ApiCreatedResponse, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import {
  type CreateCategoryRequest,
  createCategoryRequestSchema,
} from '../schemas/request/create-category-request.schema.js';
import { CategoryResponse, categoryResponseSchema } from '../schemas/response/category-response.schema.js';

@Controller({ path: 'categories', version: '1' })
export class CategoriesController {
  constructor(
    private readonly findAllUseCase: FindAllCategoriesUseCase,
    private readonly createUseCase: CreateCategoryUseCase,
  ) {}

  @Post()
  @ApiOperation({
    operationId: 'createCategory',
    summary: 'Создание категории',
  })
  @ApiCreatedResponse({
    description: 'Ответ при успешном создании новой категории',
    standardSchema: categoryResponseSchema,
  })
  async create(@Body({ schema: createCategoryRequestSchema }) command: CreateCategoryRequest): Promise<CategoryOutput> {
    return this.createUseCase.execute(command);
  }

  @Get()
  @ApiOperation({ operationId: 'findAllCategories', summary: 'Получение всех категорий' })
  @ApiOkResponse({
    description: 'Ответ при успешном получении всех категорий',
    standardSchema: categoryResponseSchema,
    isArray: true,
  })
  async findAll(): Promise<CategoryResponse[]> {
    return this.findAllUseCase.execute();
  }
}