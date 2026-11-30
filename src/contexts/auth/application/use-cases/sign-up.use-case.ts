import { Injectable } from '@nestjs/common';
import { AuthUsersPort } from '../ports/auth-users.port.js';
import { ISignUpCommand, signUpCommandSchema } from '../commands/sign-up.command.js';
import { TokensPort } from '../ports/tokens.port.js';
import { ITokenPair } from '../outputs/tokens.output.js';
import { validateCommand } from '../../../../shared/application/validation/validate-command.js';

@Injectable()
export class SignUpUseCase {
  constructor(
    private readonly authUsersPort: AuthUsersPort,
    private readonly tokensPort: TokensPort,
  ) {}

  async execute(input: ISignUpCommand): Promise<ITokenPair> {
    const command = validateCommand(signUpCommandSchema, input);

    const user = await this.authUsersPort.signUp(command);

    return this.tokensPort.generateTokens({
      sub: user.id,
      email: user.email,
    });
  }
}
