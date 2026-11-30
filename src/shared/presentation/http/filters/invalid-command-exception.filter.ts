import { ArgumentsHost, Catch, ExceptionFilter, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';
import { InvalidCommandError } from '../../../application/errors/invalid-command.error.js';

@Catch(InvalidCommandError)
export class InvalidCommandExceptionFilter implements ExceptionFilter<InvalidCommandError> {
  catch(error: InvalidCommandError, host: ArgumentsHost): void {
    host
      .switchToHttp()
      .getResponse<Response>()
      .status(HttpStatus.BAD_REQUEST)
      .json({
        statusCode: HttpStatus.BAD_REQUEST,
        error: 'Bad Request',
        message: error.issues.map((issue) =>
          issue.path.length ? `${issue.path.join('.')}: ${issue.message}` : issue.message,
        ),
      });
  }
}
