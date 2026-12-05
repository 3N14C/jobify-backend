import { CreatePostCommand } from '../commands/create-post.command.js';
import { PostEntity } from '../../domain/entities/post.entity.js';

export abstract class PostsPort {
  abstract create(command: CreatePostCommand): Promise<PostEntity>;
  abstract findAll(): Promise<PostEntity[]>;
  abstract findByTitle(title: string): Promise<PostEntity | null>;
}