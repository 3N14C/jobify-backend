import { ITokenPair, ITokenPayload } from '../outputs/tokens.output.js';

export abstract class TokensPort {
  abstract generateTokens(payload: ITokenPayload): Promise<ITokenPair>;
  abstract verifyAccessToken(token: string): Promise<ITokenPayload>;
  abstract verifyRefreshToken(token: string): Promise<ITokenPayload>;
}