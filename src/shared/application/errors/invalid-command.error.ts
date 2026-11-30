export interface ValidationIssue {
  readonly path: readonly string[];
  readonly message: string;
}

export class InvalidCommandError extends Error {
  constructor(readonly issues: readonly ValidationIssue[]) {
    super('Некорректные входные данные');
    this.name = new.target.name;
  }
}
