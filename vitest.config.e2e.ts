import { defineConfig } from 'vitest/config';

export default defineConfig({
  resolve: { tsconfigPaths: true },
  test: {
    globals: true,
    root: './',
    include: ['**/*.e2e-spec.ts'],
    env: {
      NODE_ENV: 'test',
      DATABASE_URL: 'postgresql://test:test@127.0.0.1:5432/jobify_test',
      PORT: '3000',
      ORIGIN: 'http://localhost:3001',
      ACCESS_TOKEN_SECRET: 'test-access-token-secret-at-least-32-characters',
      REFRESH_TOKEN_SECRET: 'test-refresh-token-secret-at-least-32-characters',
      ACCESS_TOKEN_EXPIRES_IN: '900',
      REFRESH_TOKEN_EXPIRES_IN: '604800',
      COOKIE_PATH: '/',
      COOKIE_REFRESH_PATH: '/api/v1/auth',
      COOKIE_SAME_SITE: 'lax',
    },
  },
});
