import { Injectable } from '@nestjs/common';
import { PostsPort } from '../ports/posts.port.js';
import { CreatePostCommand } from '../commands/create-post.command.js';
import { PostItemOutput, PostItemOutputMapper } from '../outputs/post-item.output.js';
import { PostAlreadyExistsError } from '../../domain/errors/post.errors.js';

@Injectable()
export class CreatePostUseCase {
  constructor(private readonly port: PostsPort) {}

  async execute(command: CreatePostCommand): Promise<PostItemOutput> {
    const existsPost = await this.port.findByTitle(command.title);

    if (existsPost) throw new PostAlreadyExistsError();

    const createdPost = await this.port.create(command);

    return PostItemOutputMapper.fromDomain(createdPost);
  }
}