import { ISignUpCommand } from '../commands/sign-up.command.js';
import { TAuthUserCredentials, TAuthUserEntity } from '../../domain/entities/auth-user.entity.js';

export abstract class AuthUsersPort {
  abstract signUp(command: ISignUpCommand): Promise<TAuthUserEntity>;
  abstract findCredentialsByEmail(email: string): Promise<TAuthUserCredentials | null>;
}