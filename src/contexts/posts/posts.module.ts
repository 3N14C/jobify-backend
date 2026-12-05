import { Module } from '@nestjs/common';
import { PostsPort } from './application/ports/posts.port.js';
import { PrismaPostsAdapter } from './infra/adapters/prisma/prisma-posts.adapter.js';
import { CreatePostUseCase } from './application/use-cases/create-post.use-case.js';
import { PostsController } from './presentation/http/controllers/posts.controller.js';
import { FindAllPostsUseCase } from './application/use-cases/find-all-posts.use-case.js';

@Module({
  providers: [
    CreatePostUseCase,
    FindAllPostsUseCase,
    {
      provide: PostsPort,
      useClass: PrismaPostsAdapter,
    },
  ],
  controllers: [PostsController],
})
export class PostsModule {}