import { Injectable } from '@nestjs/common';
import { AuthUsersPort } from '../ports/auth-users.port.js';
import { ITokenPair } from '../outputs/tokens.output.js';
import { ISignInCommand, signInCommandSchema } from '../commands/sign-in.command.js';
import { TokensPort } from '../ports/tokens.port.js';
import { AuthInvalidCredentials } from '../../domain/errors/auth.errors.js';
import { PasswordVerifierPort } from '../ports/password-verifier.port.js';
import { validateCommand } from '../../../../shared/application/validation/validate-command.js';

@Injectable()
export class SignInUseCase {
  constructor(
    private readonly authUsersPort: AuthUsersPort,
    private readonly tokensPort: TokensPort,
    private readonly passwordVerifierPort: PasswordVerifierPort,
  ) {}

  async execute(input: ISignInCommand): Promise<ITokenPair> {
    const command = validateCommand(signInCommandSchema, input);

    const user = await this.authUsersPort.findCredentialsByEmail(command.email);

    if (!user) throw new AuthInvalidCredentials();

    const isPasswordValid = await this.passwordVerifierPort.verify(user.hashedPassword, command.password);

    if (!isPasswordValid) {
      throw new AuthInvalidCredentials();
    }

    return this.tokensPort.generateTokens({
      sub: user.id,
      email: user.email,
    });
  }
}
