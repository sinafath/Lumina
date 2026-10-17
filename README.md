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
