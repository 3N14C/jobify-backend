import { Module } from '@nestjs/common';
import { CategoriesController } from './presentation/http/controllers/categories.controller.js';
import { CategoriesPort } from './application/ports/categories.port.js';
import { PrismaCategoryAdapter } from './infra/adapters/prisma/prisma-category.adapter.js';
import { FindAllCategoriesUseCase } from './application/use-cases/find-all-categories.use-case.js';
import { CreateCategoryUseCase } from './application/use-cases/create-category.use-case.js';

@Module({
  providers: [
    FindAllCategoriesUseCase,
    CreateCategoryUseCase,
    {
      provide: CategoriesPort,
      useClass: PrismaCategoryAdapter,
    },
  ],
  controllers: [CategoriesController],
})
export class CategoriesModule {}