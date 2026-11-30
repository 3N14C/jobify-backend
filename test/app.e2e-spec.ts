import { Test } from '@nestjs/testing';
import type { NestExpressApplication } from '@nestjs/platform-express';
import type { OpenAPIObject, SchemaObject } from '@nestjs/swagger';
import { afterAll, beforeAll, beforeEach, describe, expect, it, vi } from 'vitest';
import request from 'supertest';
import { AppModule } from '../src/app.module.js';
import { configureApp } from '../src/configure-app.js';
import type { UserEntity } from '../src/contexts/users/domain/entities/user.entity.js';
import { UsersPort } from '../src/contexts/users/application/ports/users.port.js';
import { userResponseSchema } from '../src/contexts/users/presentation/http/schemas/response/user-response.schema.js';
import { PrismaService } from '../src/shared/infra/prisma/prisma.service.js';
import { CategoriesPort } from '../src/contexts/categories/application/ports/categories.port.js';
import { PasswordHasherPort } from '../src/contexts/users/application/ports/password-hasher.port.js';
import { PasswordVerifierPort } from '../src/contexts/auth/application/ports/password-verifier.port.js';
import { InvalidCommandError } from '../src/shared/application/errors/invalid-command.error.js';

describe('HTTP API validation and OpenAPI', () => {
  let app: NestExpressApplication;
  const findAll = vi.fn<UsersPort['findAll']>();
  const findById = vi.fn<UsersPort['findById']>();
  const findByEmail = vi.fn<UsersPort['findByEmail']>();
  const createUser = vi.fn<UsersPort['create']>();
  const hash = vi.fn<PasswordHasherPort['hash']>();
  const verify = vi.fn<PasswordVerifierPort['verify']>();
  const existsByName = vi.fn<CategoriesPort['existsByName']>();
  const createCategory = vi.fn<CategoriesPort['create']>();
  const user: UserEntity = {
    id: 'tz4a98xxat96iws9zmbrgj3a',
    name: 'Test User',
    email: 'test@example.com',
    hashedPassword: 'private-password-hash',
    createdAt: new Date('2026-11-27T00:00:00.000Z'),
    updatedAt: new Date('2026-11-27T01:00:00.000Z'),
  };

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    })
      .overrideProvider(UsersPort)
      .useValue({ findAll, findById, findByEmail, create: createUser })
      .overrideProvider(PasswordHasherPort)
      .useValue({ hash })
      .overrideProvider(PasswordVerifierPort)
      .useValue({ verify })
      .overrideProvider(CategoriesPort)
      .useValue({ existsByName, create: createCategory })
      .overrideProvider(PrismaService)
      .useValue({})
      .compile();

    app = moduleFixture.createNestApplication<NestExpressApplication>();
    configureApp(app);
    await app.init();
  });

  beforeEach(() => {
    vi.resetAllMocks();
    findAll.mockReset().mockResolvedValue([user]);
    findById.mockReset().mockResolvedValue(user);
    findByEmail.mockResolvedValue(null);
    createUser.mockImplementation(async (data) => ({ ...user, ...data }));
    hash.mockResolvedValue(user.hashedPassword);
    verify.mockResolvedValue(true);
    existsByName.mockResolvedValue(false);
    createCategory.mockImplementation(async (data) => ({
      ...data,
      id: user.id,
      createdAt: user.createdAt,
      updatedAt: user.updatedAt,
    }));
  });

  it('returns only public fields with an ISO date on GET /api/v1/users', async () => {
    const response = await request(app.getHttpServer()).get('/api/v1/users').expect(200);

    expect(response.body).toEqual([
      {
        id: user.id,
        name: user.name,
        email: user.email,
        createdAt: user.createdAt.toISOString(),
      },
    ]);
    expect(userResponseSchema.array().safeParse(response.body).success).toBe(true);
    expect(response.text).not.toContain(user.hashedPassword);
  });

  it('returns an empty JSON array when there are no users', async () => {
    findAll.mockResolvedValue([]);

    await request(app.getHttpServer()).get('/api/v1/users').expect(200, []);
  });

  it('returns the same public JSON shape for a single user', async () => {
    const response = await request(app.getHttpServer()).get(`/api/v1/users/${user.id}`).expect(200);

    expect(findById).toHaveBeenCalledWith(user.id);
    expect(response.body).toEqual({
      id: user.id,
      name: user.name,
      email: user.email,
      createdAt: user.createdAt.toISOString(),
    });
    expect(userResponseSchema.safeParse(response.body).success).toBe(true);
    expect(response.text).not.toContain(user.hashedPassword);
  });

  it('keeps the API prefix and URI version', async () => {
    await request(app.getHttpServer()).get('/users').expect(404);
  });

  it.each([
    ['/api/v1/auth/sign-up', { name: '   ', email: 'test@example.com', password: 'secret' }, 'name'],
    ['/api/v1/auth/sign-up', { name: 'Test', email: 'invalid-email', password: 'secret' }, 'email'],
    ['/api/v1/auth/sign-up', { name: 'Test', email: 'test@example.com', password: 'short' }, 'password'],
    ['/api/v1/auth/sign-in', { email: 'invalid-email', password: 'secret' }, 'email'],
    ['/api/v1/auth/sign-in', { email: 'test@example.com', password: 'short' }, 'password'],
    ['/api/v1/categories', { name: '   ', logoUrl: 'https://example.com/logo.svg' }, 'name'],
    ['/api/v1/categories', { name: 'Test', logoUrl: 'invalid-url' }, 'logoUrl'],
  ])('rejects invalid HTTP input on %s: %j', async (url, body, field) => {
    const response = await request(app.getHttpServer()).post(url).send(body).expect(400);

    expect(response.body).toMatchObject({ statusCode: 400, error: 'Bad Request' });
    expect(response.body.message).toEqual(expect.arrayContaining([expect.stringContaining(`${field}:`)]));
    expect(findByEmail).not.toHaveBeenCalled();
    expect(hash).not.toHaveBeenCalled();
    expect(verify).not.toHaveBeenCalled();
    expect(createUser).not.toHaveBeenCalled();
    expect(existsByName).not.toHaveBeenCalled();
    expect(createCategory).not.toHaveBeenCalled();
  });

  it('normalizes sign-up fields, preserves password spaces, and sets token cookies', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/v1/auth/sign-up')
      .send({ name: '  Test User  ', email: '  TEST@EXAMPLE.COM  ', password: ' secret ' })
      .expect(201);

    expect(findByEmail).toHaveBeenCalledWith('test@example.com');
    expect(hash).toHaveBeenCalledWith(' secret ');
    expect(createUser).toHaveBeenCalledWith({
      name: 'Test User',
      email: 'test@example.com',
      hashedPassword: user.hashedPassword,
    });
    expect(response.headers['set-cookie']).toEqual(
      expect.arrayContaining([
        expect.stringMatching(/^accessToken=.*HttpOnly/),
        expect.stringMatching(/^refreshToken=.*HttpOnly/),
      ]),
    );
  });

  it('normalizes sign-in email without changing the password', async () => {
    findByEmail.mockResolvedValue(user);

    await request(app.getHttpServer())
      .post('/api/v1/auth/sign-in')
      .send({ email: '  TEST@EXAMPLE.COM  ', password: ' secret ' })
      .expect(200);

    expect(findByEmail).toHaveBeenCalledWith('test@example.com');
    expect(verify).toHaveBeenCalledWith(user.hashedPassword, ' secret ');
  });

  it('creates a category using the normalized command', async () => {
    const response = await request(app.getHttpServer())
      .post('/api/v1/categories')
      .send({ name: '  Development  ', logoUrl: 'https://example.com/logo.svg' })
      .expect(201);

    expect(existsByName).toHaveBeenCalledWith('Development');
    expect(createCategory).toHaveBeenCalledWith({ name: 'Development', logoUrl: 'https://example.com/logo.svg' });
    expect(response.body).toEqual({ id: user.id, name: 'Development', logoUrl: 'https://example.com/logo.svg' });
  });

  it('maps application validation failures to HTTP 400 without exposing input values', async () => {
    const issue = { path: ['password'], message: 'Invalid password' };
    createUser.mockRejectedValue(new InvalidCommandError([issue]));

    const response = await request(app.getHttpServer())
      .post('/api/v1/auth/sign-up')
      .send({ name: 'Test', email: 'test@example.com', password: 'sensitive-password' })
      .expect(400);

    expect(response.body).toEqual({ statusCode: 400, error: 'Bad Request', message: ['password: Invalid password'] });
    expect(response.text).not.toContain('sensitive-password');
    expect(response.headers['set-cookie']).toBeUndefined();
  });

  it('serves Swagger UI', async () => {
    const response = await request(app.getHttpServer()).get('/docs').expect(200);

    expect(response.text).toContain('swagger-ui');
  });

  it('documents the versioned route and the actual JSON response for Orval', async () => {
    const response = await request(app.getHttpServer()).get('/openapi.json').expect(200);
    const document = response.body as OpenAPIObject;
    const operation = document.paths['/api/v1/users'].get!;
    const ok = operation.responses['200'];

    expect(document.openapi).toMatch(/^3\./);
    expect(operation.operationId).toBe('usersList');
    expect(operation.tags).toEqual(['Users']);
    expect(ok).toHaveProperty('content.application/json');
    if (!ok || '$ref' in ok) throw new Error('Expected an inline response');
    const schema = ok.content!['application/json'].schema as SchemaObject;
    const itemSchema = schema.items!;
    const item = (
      '$ref' in itemSchema
        ? document.components?.schemas?.[itemSchema.$ref.replace('#/components/schemas/', '')]
        : itemSchema
    ) as SchemaObject;

    expect(schema.type).toBe('array');
    expect(item.required).toEqual(expect.arrayContaining(['id', 'name', 'email', 'createdAt']));
    expect(Object.keys(item.properties!).sort()).toEqual(['createdAt', 'email', 'id', 'name']);
    expect(item.properties!.createdAt).toMatchObject({ type: 'string', format: 'date-time' });
    expect(item.properties!.email).toMatchObject({ type: 'string', format: 'email' });
    expect(JSON.stringify(document)).not.toContain('hashedPassword');
  });

  afterAll(async () => {
    await app.close();
  });
});
