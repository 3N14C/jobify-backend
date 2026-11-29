import type { UserEntity } from '../../domain/entities/user.entity.js';

export abstract class UsersPort {
  abstract findAll(): Promise<UserEntity[]>;
  abstract findById(id: string): Promise<UserEntity | null>;
  abstract findByEmail(email: string): Promise<UserEntity | null>;
  abstract create(user: Pick<UserEntity, 'name' | 'email' | 'hashedPassword'>): Promise<UserEntity>;
}