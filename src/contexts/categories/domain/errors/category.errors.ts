import { DomainError } from '../../../../shared/domain/errors/domain.error.js';

export class CategoryAlreadyExist extends DomainError {
  constructor() {
    super('Категория с таким именем уже существует', 'conflict');
  }
}