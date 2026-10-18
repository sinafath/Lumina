# Lumina

## Prisma with PostgreSQL

Set `DATABASE_URL` in `.env` to a PostgreSQL TCP connection string (`postgres://` or
`postgresql://`). Prisma reads the value through `prisma.config.ts`; do not add the URL
to `prisma/schema.prisma`.

The Prisma client is generated automatically before production builds. To sync the
schema to the database and test connectivity locally, run:

```bash
pnpm db:push
pnpm db:test
```

Use `pnpm db:studio` to open Prisma Studio or `pnpm db:generate` to regenerate the
client after schema changes.

## Database integration tests

The Prisma integration tests use a dedicated PostgreSQL database and never fall back
to `DATABASE_URL`. Create a `.env.test` file with a `TEST_DATABASE_URL` pointing to
that database. The test runner rejects the application database if the URL matches;
when no application URL is available to compare, the test database name must contain
`test`.

Before the first run, point `DATABASE_URL` at the test database and run
`pnpm exec prisma db push` to apply the schema. Then run `pnpm test:integration`.
The tests create uniquely named records and remove them after each test.
