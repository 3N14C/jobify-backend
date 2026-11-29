import { Injectable } from '@nestjs/common';
import { UsersFacade } from '../../../../users/application/users.facade.js';
import { AuthUsersPort } from '../../../application/ports/auth-users.port.js';
import { ISignUpCommand } from '../../../application/commands/sign-up.command.js';
import { TAuthUserCredentials, TAuthUserEntity } from '../../../domain/entities/auth-user.entity.js';

@Injectable()
export class UsersAuthAdapter implements AuthUsersPort {
  constructor(private readonly usersFacade: UsersFacade) {}

  signUp(command: ISignUpCommand): Promise<TAuthUserEntity> {
    return this.usersFacade.create(command);
  }

  findCredentialsByEmail(email: string): Promise<TAuthUserCredentials | null> {
    return this.usersFacade.findCredentialsByEmail(email);
  }
}