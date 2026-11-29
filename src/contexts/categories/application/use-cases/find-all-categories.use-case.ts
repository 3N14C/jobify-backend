import { Injectable } from '@nestjs/common';
import { CategoriesPort } from '../ports/categories.port.js';
import { CategoryOutput, CategoryOutputMapper } from '../outputs/category.output.js';

@Injectable()
export class FindAllCategoriesUseCase {
  constructor(private readonly port: CategoriesPort) {}

  async execute(): Promise<CategoryOutput[]> {
    const categories = await this.port.findMany();

    return categories.map(CategoryOutputMapper.fromDomain);
  }
}