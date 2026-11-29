import { CreateCategoryCommand } from '../commands/create-category.command.js';
import { CategoryEntity } from '../../domain/entities/category.entity.js';

export abstract class CategoriesPort {
  abstract create(command: CreateCategoryCommand): Promise<CategoryEntity>;
  abstract findMany(): Promise<CategoryEntity[]>;
  abstract existsByName(name: string): Promise<boolean>;
}