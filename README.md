<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

[circleci-image]: https://img.shields.io/circleci/build/github/nestjs/nest/master?token=abc123def456
[circleci-url]: https://circleci.com/gh/nestjs/nest

  <p align="center">A progressive <a href="http://nodejs.org" target="_blank">Node.js</a> framework for building efficient and scalable server-side applications.</p>
    <p align="center">
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/v/@nestjs/core.svg" alt="NPM Version" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/l/@nestjs/core.svg" alt="Package License" /></a>
<a href="https://www.npmjs.com/~nestjscore" target="_blank"><img src="https://img.shields.io/npm/dm/@nestjs/common.svg" alt="NPM Downloads" /></a>
<a href="https://circleci.com/gh/nestjs/nest" target="_blank"><img src="https://img.shields.io/circleci/build/github/nestjs/nest/master" alt="CircleCI" /></a>
<a href="https://discord.gg/G7Qnnhy" target="_blank"><img src="https://img.shields.io/badge/discord-online-brightgreen.svg" alt="Discord"/></a>
<a href="https://opencollective.com/nest#backer" target="_blank"><img src="https://opencollective.com/nest/backers/badge.svg" alt="Backers on Open Collective" /></a>
<a href="https://opencollective.com/nest#sponsor" target="_blank"><img src="https://opencollective.com/nest/sponsors/badge.svg" alt="Sponsors on Open Collective" /></a>
  <a href="https://paypal.me/kamilmysliwiec" target="_blank"><img src="https://img.shields.io/badge/Donate-PayPal-ff3f59.svg" alt="Donate us"/></a>
    <a href="https://opencollective.com/nest#sponsor"  target="_blank"><img src="https://img.shields.io/badge/Support%20us-Open%20Collective-41B883.svg" alt="Support us"></a>
  <a href="https://twitter.com/nestframework" target="_blank"><img src="https://img.shields.io/twitter/follow/nestframework.svg?style=social&label=Follow" alt="Follow us on Twitter"></a>
</p>
  <!--[![Backers on Open Collective](https://opencollective.com/nest/backers/badge.svg)](https://opencollective.com/nest#backer)
  [![Sponsors on Open Collective](https://opencollective.com/nest/sponsors/badge.svg)](https://opencollective.com/nest#sponsor)-->

## Description

[Nest](https://github.com/nestjs/nest) framework TypeScript starter repository.

## Project setup

```bash
$ pnpm install
```

## Local PostgreSQL with Docker

The database runs from the official `postgres:19.0` image. A custom Dockerfile is
not needed. Docker Compose publishes it only on `127.0.0.1:5432` and keeps data in
the `postgres_data` named volume, mounted at `/var/lib/postgresql` for PostgreSQL 19.

If `.env` does not exist yet, copy `.env.example` to `.env`. Set `POSTGRES_DB`,
`POSTGRES_USER`, `POSTGRES_PASSWORD` and `POSTGRES_PORT`, and keep `DATABASE_URL`
in sync with them. The example credentials are for local development. URL-encode
special characters in the password when putting it into `DATABASE_URL`.
Write the full connection URL: `dotenv/config`, used by Prisma, does not expand
`${POSTGRES_USER}`, `${POSTGRES_PASSWORD}` or `${POSTGRES_PORT}` inside it.

```bash
# Start PostgreSQL and wait for its health check
docker compose up -d --wait postgres

# Check status / follow logs
docker compose ps
docker compose logs -f postgres

# Apply existing Prisma migrations
pnpm exec prisma migrate deploy --config prisma7.config.ts

# Generate the client
pnpm exec prisma generate --config prisma7.config.ts

# Stop containers (the database volume is preserved)
docker compose down
```

To create a new development migration after editing `prisma/schema.prisma`, run
`pnpm exec prisma migrate dev --name init --config prisma7.config.ts` (choose a
descriptive migration name for later changes).

The NestJS application runs on the host and connects to `127.0.0.1`. If it is
later moved into the same Compose project, use `postgres:5432` in its connection
URL. PostgreSQL's initialization variables create the database and user only
when the data volume is empty; changing them later does not update existing
users, passwords or databases.

## Compile and run the project

```bash
# development
$ pnpm run start

# watch mode
$ pnpm run start:dev

# production mode
$ pnpm run start:prod
```

## Swagger and frontend client generation

After starting the application, the following URLs are available (for `PORT=3000`):

- Swagger UI: `http://localhost:3000/docs`
- OpenAPI JSON for Orval: `http://localhost:3000/openapi.json`
- OpenAPI YAML: `http://localhost:3000/openapi.yaml`
- Users endpoint: `GET http://localhost:3000/api/v1/users`

HTTP request/response Zod schemas live in
`src/contexts/users/presentation/http/schemas`. The domain user keeps JavaScript
`Date` objects. The application mapper selects public fields and converts dates
to ISO strings in `TUserSummary`. Controllers return use-case results directly.

The users list operation has the OpenAPI `operationId` `usersList`. To generate
a client in the frontend project, set Orval's `input.target` to
`http://localhost:3000/openapi.json` (or a downloaded copy of that document), then
choose the client appropriate for that frontend. No frontend generator is
installed in this backend project.

## Input validation

Each write/sign-in use case owns a Zod command schema in its context's
`application/commands/`. HTTP request schemas reuse that schema instead of
redeclaring field rules. If an HTTP contract differs, compose its transport
schema and explicitly map the request to a command.

The HTTP `StandardSchemaValidationPipe` validates request data, and each use case
calls `validateCommand` before accessing its ports. Direct facade calls and
future non-HTTP entry points therefore enforce the same rules. Both checks use
the parsed result; transformations must be safe to repeat. Names are trimmed
before checking length, emails are trimmed and lowercased, and passwords are
preserved exactly as supplied.

Shared user input policies are exposed from `contexts/users/api/` and composed
into separate users/auth commands. Auth does not import private users commands.
Uniqueness and other state-dependent business rules remain in use cases and
database constraints.

`validateCommand` throws the framework-independent `InvalidCommandError` with
field paths and messages, without input values. An HTTP exception filter maps
it to `400 Bad Request`, using the same response shape as the request pipe.

## Run tests

```bash
# unit tests
$ pnpm run test

# e2e tests
$ pnpm run test:e2e

# test coverage
$ pnpm run test:cov
```

## Deployment

When you're ready to deploy your NestJS application to production, there are some key steps you can take to ensure it runs as efficiently as possible. Check out the [deployment documentation](https://docs.nestjs.com/deployment) for more information.

If you are looking for a cloud-based platform to deploy your NestJS application, check out [Mau](https://mau.nestjs.com), our official platform for deploying NestJS applications on AWS. Mau makes deployment straightforward and fast, requiring just a few simple steps:

```bash
$ pnpm install -g @nestjs/mau
$ mau deploy
```

With Mau, you can deploy your application in just a few clicks, allowing you to focus on building features rather than managing infrastructure.

## Observability

In production applications, observability is essential for understanding how your system behaves, detecting issues early, and maintaining reliable performance.

[NestJS Observe](https://observe.nestjs.com) automatically instruments your NestJS application, giving you deep visibility into your system with minimal setup:

- **Distributed tracing:** Follow requests across services and understand how they flow through your system.
- **Waterfall analysis:** Visualize request execution and identify slow operations, bottlenecks, and unexpected delays.
- **Performance analysis:** Analyze application performance in real time and quickly pinpoint areas that need optimization.
- **Metrics:** Track key application and infrastructure metrics to understand system health and performance trends.
- **Logging:** Centralize and correlate logs with traces and other telemetry to make debugging easier.
- **Error tracking:** Detect errors quickly and investigate their root causes with the surrounding context.
- **SLA monitoring:** Track service-level objectives and identify when your application is approaching or exceeding defined thresholds.
- **Alarms and alerts:** Set up alerts for critical errors, performance degradation, SLA violations, and other anomalies so your team can react quickly.

To add it to this project, run this and approve the code it prints at [observe.nestjs.com/link](https://observe.nestjs.com/link) - signing up for free if you have no account:

```bash
$ npx @nestjs/observe link
```

It installs `@nestjs/observe`, wires it into `AppModule` and `main.ts`, and writes the app key and secret into `.env`, which every `nest start` script (`start`, `start:dev`, `start:debug`) then loads. In production, set `OBSERVE_APP_KEY` and `OBSERVE_APP_SECRET` in the environment instead.

Or do it by hand:

```bash
$ pnpm install @nestjs/observe
```

Then follow the [setup guide](https://docs.nestjs.com/observability/sdk) - it takes a single import and an app key.

The free plan needs no payment details and covers 300,000 events a month. You can also browse the [live demo](https://www.observe-demo.nestjs.com/dashboard) first - the whole dashboard over a busy service's data, with nothing to install.

## Resources

Check out a few resources that may come in handy when working with NestJS:

- Visit the [NestJS Documentation](https://docs.nestjs.com) to learn more about the framework.
- For questions and support, please visit our [Discord channel](https://discord.gg/G7Qnnhy).
- To dive deeper and get more hands-on experience, check out our official video [courses](https://courses.nestjs.com/).
- Deploy your application to AWS with the help of [NestJS Mau](https://mau.nestjs.com) in just a few clicks.
- Auto-instrument your application with [NestJS Observe](https://observe.nestjs.com). Distributed tracing, metrics, and logging made easy. Error tracking and performance monitoring for your NestJS applications.
- Visualize your application graph and interact with the NestJS application in real-time using [NestJS Devtools](https://devtools.nestjs.com).
- Need help with your project (part-time to full-time)? Check out our official [enterprise support](https://enterprise.nestjs.com).
- To stay in the loop and get updates, follow us on [X](https://x.com/nestframework) and [LinkedIn](https://linkedin.com/company/nestjs).
- Looking for a job, or have a job to offer? Check out our official [Jobs board](https://jobs.nestjs.com).

## Support

Nest is an MIT-licensed open source project. It can grow thanks to the sponsors and support by the amazing backers. If you'd like to join them, please [read more here](https://docs.nestjs.com/support).

## Stay in touch

- Author - [Kamil Myśliwiec](https://twitter.com/kammysliwiec)
- Website - [https://nestjs.com](https://nestjs.com/)
- Twitter - [@nestframework](https://twitter.com/nestframework)

## License

Nest is [MIT licensed](https://github.com/nestjs/nest/blob/master/LICENSE).
