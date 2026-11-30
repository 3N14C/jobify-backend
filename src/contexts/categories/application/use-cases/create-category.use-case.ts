import { Injectable } from '@nestjs/common';
import { CategoriesPort } from '../ports/categories.port.js';
import { CategoryOutput, CategoryOutputMapper } from '../outputs/category.output.js';
import { CreateCategoryCommand, createCategoryCommandSchema } from '../commands/create-category.command.js';
import { CategoryAlreadyExist } from '../../domain/errors/category.errors.js';
import { validateCommand } from '../../../../shared/application/validation/validate-command.js';

@Injectable()
export class CreateCategoryUseCase {
  constructor(private readonly port: CategoriesPort) {}

  async execute(input: CreateCategoryCommand): Promise<CategoryOutput> {
    const command = validateCommand(createCategoryCommandSchema, input);

    const isExist = await this.port.existsByName(command.name);

    if (isExist) throw new CategoryAlreadyExist();

    const category = await this.port.create(command);

    return CategoryOutputMapper.fromDomain(category);
  }
}
