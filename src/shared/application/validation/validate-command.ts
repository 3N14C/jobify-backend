import { z } from 'zod';
import { InvalidCommandError } from '../errors/invalid-command.error.js';

export function validateCommand<T extends z.ZodType>(schema: T, input: z.input<T>): z.output<T> {
  const result = schema.safeParse(input);

  if (!result.success) {
    throw new InvalidCommandError(
      result.error.issues.map((issue) => ({
        path: issue.path.map(String),
        message: issue.message,
      })),
    );
  }

  return result.data;
}
