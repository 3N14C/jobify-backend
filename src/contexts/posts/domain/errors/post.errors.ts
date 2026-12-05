import { DomainError } from '../../../../shared/domain/errors/domain.error.js';

export class PostAlreadyExistsError extends DomainError {
  constructor() {
    super('Пост с таким названием уже существует', 'conflict');
  }
}