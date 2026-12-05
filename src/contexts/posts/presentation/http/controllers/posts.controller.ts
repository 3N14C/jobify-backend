import { Body, Controller, Get, Post } from '@nestjs/common';
import { CreatePostUseCase } from '../../../application/use-cases/create-post.use-case.js';
import { ApiConflictResponse, ApiCreatedResponse, ApiOkResponse, ApiOperation } from '@nestjs/swagger';
import { type CreatePostRequest, createPostRequestSchema } from '../schemas/request/create-post-request.schema.js';
import {
  MessageResponse,
  messageResponseSchema,
} from '../../../../../shared/presentation/http/schemas/response/message-response.schema.js';
import { PostItemResponse, postItemResponseSchema } from '../schemas/response/post-item-response.schema.js';
import { FindAllPostsUseCase } from '../../../application/use-cases/find-all-posts.use-case.js';

@Controller({ path: 'posts', version: '1' })
export class PostsController {
  constructor(
    private readonly createUseCase: CreatePostUseCase,
    private readonly findAllUseCase: FindAllPostsUseCase,
  ) {}

  @Post()
  @ApiOperation({
    operationId: 'createPost',
    summary: 'Создание поста',
  })
  @ApiCreatedResponse({
    standardSchema: messageResponseSchema,
    description: 'Ответ при успешном создании нового поста',
  })
  @ApiConflictResponse({
    description: 'Ответ при попытке создания поста с уже существующим названием',
  })
  async create(@Body({ schema: createPostRequestSchema }) command: CreatePostRequest): Promise<MessageResponse> {
    await this.createUseCase.execute(command);

    return {
      message: 'Пост успешно создан',
    };
  }

  @Get()
  @ApiOperation({
    operationId: 'findAllPosts',
    summary: 'Получение всех постов',
  })
  @ApiOkResponse({
    standardSchema: postItemResponseSchema,
    isArray: true,
    description: 'Ответ при успешном получении всех постов',
  })
  async findAll(): Promise<PostItemResponse[]> {
    return this.findAllUseCase.execute();
  }
}