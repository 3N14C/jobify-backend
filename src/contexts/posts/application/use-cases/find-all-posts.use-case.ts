import { Injectable } from '@nestjs/common';
import { PostsPort } from '../ports/posts.port.js';
import { PostItemOutput, PostItemOutputMapper } from '../outputs/post-item.output.js';

@Injectable()
export class FindAllPostsUseCase {
  constructor(private readonly port: PostsPort) {}

  async execute(): Promise<PostItemOutput[]> {
    const posts = await this.port.findAll();

    return posts.map(PostItemOutputMapper.fromDomain);
  }
}