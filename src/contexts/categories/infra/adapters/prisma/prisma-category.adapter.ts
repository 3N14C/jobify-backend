import { Injectable } from '@nestjs/common';
import { CategoriesPort } from '../../../application/ports/categories.port.js';
import { PrismaService } from '../../../../../shared/infra/prisma/prisma.service.js';
import { CreateCategoryCommand } from '../../../application/commands/create-category.command.js';
import { CategoryEntity } from '../../../domain/entities/category.entity.js';

@Injectable()
export class PrismaCategoryAdapter implements CategoriesPort {
  constructor(private readonly prisma: PrismaService) {}

  create(command: CreateCategoryCommand): Promise<CategoryEntity> {
    return this.prisma.category.create({
      data: command,
    });
  }

  findMany(): Promise<CategoryEntity[]> {
    return this.prisma.category.findMany();
  }

  async existsByName(name: string): Promise<boolean> {
    const category = await this.prisma.category.findUnique({
      where: {
        name,
      },
    });

    return !!category;
  }
}