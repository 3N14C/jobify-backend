import { Injectable } from '@nestjs/common';
import { UsersPort } from '../ports/users.port.js';
import { UserAlreadyExistsError } from '../../domain/errors/user.errors.js';
import { PasswordHasherPort } from '../ports/password-hasher.port.js';
import { TUserOutput, UserOutputMapper } from '../outputs/user.output.js';
import { CreateUserCommand, createUserCommandSchema } from '../commands/create-user.command.js';
import { validateCommand } from '../../../../shared/application/validation/validate-command.js';

@Injectable()
export class CreateUserUseCase {
  constructor(
    private readonly usersPort: UsersPort,
    private readonly passwordHasherPort: PasswordHasherPort,
  ) {}

  async execute(input: CreateUserCommand): Promise<TUserOutput> {
    const command = validateCommand(createUserCommandSchema, input);

    const existingUser = await this.usersPort.findByEmail(command.email);

    if (existingUser) throw new UserAlreadyExistsError();

    const hashedPassword = await this.passwordHasherPort.hash(command.password);

    const user = await this.usersPort.create({
      name: command.name,
      email: command.email,
      hashedPassword,
    });

    return UserOutputMapper.fromDomain(user);
  }
}
