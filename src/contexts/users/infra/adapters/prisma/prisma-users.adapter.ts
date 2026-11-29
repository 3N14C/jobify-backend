import { Injectable } from '@nestjs/common';
import { UsersPort } from '../../../application/ports/users.port.js';
import { PrismaService } from '../../../../../shared/infra/prisma/prisma.service.js';
import type { UserEntity } from '../../../domain/entities/user.entity.js';

@Injectable()
export class PrismaUsersAdapter implements UsersPort {
  constructor(private readonly prisma: PrismaService) {}

  findAll(): Promise<UserEntity[]> {
    return this.prisma.user.findMany();
  }

  findById(id: string): Promise<UserEntity | null> {
    return this.prisma.user.findUnique({
      where: {
        id,
      },
    });
  }

  findByEmail(email: string): Promise<UserEntity | null> {
    return this.prisma.user.findUnique({
      where: {
        email,
      },
    });
  }

  create(user: Omit<UserEntity, 'id' | 'updatedAt' | 'createdAt'>): Promise<UserEntity> {
    return this.prisma.user.create({
      data: user,
    });
  }
}