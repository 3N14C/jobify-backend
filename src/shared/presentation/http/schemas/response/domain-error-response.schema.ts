import { z } from 'zod';

export const domainErrorResponseSchema = z
  .object({
    message: z.string().meta({ description: 'Сообщение ошибки' }),
    statusCode: z.number().meta({ description: 'Код ошибки' }),
  })
  .meta({
    id: 'DomainErrorResponse',
    description: 'Доменная ошибка',
  });

export type DomainErrorResponse = z.infer<typeof domainErrorResponseSchema>;