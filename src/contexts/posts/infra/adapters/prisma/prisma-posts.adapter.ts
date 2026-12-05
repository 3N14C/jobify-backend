import { Injectable } from '@nestjs/common';
import { PostsPort } from '../../../application/ports/posts.port.js';
import { PrismaService } from '../../../../../shared/infra/prisma/prisma.service.js';
import { CreatePostCommand } from '../../../application/commands/create-post.command.js';
import { PostEntity } from '../../../domain/entities/post.entity.js';

@Injectable()
export class PrismaPostsAdapter implements PostsPort {
  constructor(private readonly prisma: PrismaService) {}

  create(command: CreatePostCommand): Promise<PostEntity> {
    return this.prisma.post.create({
      data: command,
    });
  }

  findAll(): Promise<PostEntity[]> {
    return this.prisma.post.findMany();
  }

  findByTitle(title: string): Promise<PostEntity | null> {
    return this.prisma.post.findUnique({
      where: {
        title,
      },
    });
  }
}