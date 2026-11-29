export interface ITokenPair {
  accessToken: string
  refreshToken: string
}

export interface ITokenPayload {
  sub: string
  email: string
}