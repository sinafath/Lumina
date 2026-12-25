# Lumina

Travel experience booking web app. Users can browse, search, and book experiences. Hosts can apply to list their own experiences. The app supports English and Persian (with RTL layout).

- Website: https://lumina-chi-umber-63.vercel.app
- Figma: [Design file](https://www.figma.com/design/VvZuRhq3fgd1ZNNacGy5aG/Untitled?node-id=11-241&t=Pus2WgCOqWMvZWLB-1) (designed by me)

## Tech stack

- Framework: Next.js 16 (App Router, Server Components, Server Actions)
- Language: TypeScript (strict mode)
- UI: React 19, Tailwind CSS 4, shadcn/ui, react-aria-components
- Database: PostgreSQL with Prisma 7
- Auth: password (argon2) and Google OAuth (arctic), JWT sessions (jose)
- Storage: S3-compatible object storage (AWS SDK)
- Email: Nodemailer
- i18n: English and Persian, with locale-based routing
- Testing: Vitest (unit, component, integration)

## Prerequisites

- Node.js 20+
- pnpm 11+
- PostgreSQL database
- S3-compatible storage (for image uploads)
- Google OAuth credentials (optional, for social login)

## Setup

1. Install dependencies:

   ```bash
   pnpm install
   ```

2. Copy the environment template and fill in values:

   ```bash
   cp .env.example .env
   ```

3. Set `DATABASE_URL` in `.env` to a PostgreSQL connection string.

4. Push the database schema:

   ```bash
   pnpm db:push
   ```

5. (Optional) Seed the database:

   ```bash
   pnpm tsx packages/database/scripts/seed/seed.ts
   ```

6. Start the dev server:

   ```bash
   pnpm dev:web
   ```

Open http://localhost:3000.

## Environment variables

| Variable | Description |
| --- | --- |
| `DATABASE_URL` | PostgreSQL connection string |
| `TEST_DATABASE_URL` | PostgreSQL connection string for tests (in `.env.test`) |
| `S3_REGION` | S3 region |
| `S3_ENDPOINT` | S3 endpoint URL |
| `S3_ACCESS_KEY_ID` | S3 access key |
| `S3_SECRET_ACCESS_KEY` | S3 secret key |
| `S3_BUCKET_NAME` | S3 bucket name |
| `NEXT_PUBLIC_STORAGE_CDN_URL` | Public CDN URL for stored images |
| `NEXT_APP_URL` | Public app URL (used for OAuth callbacks) |
| `GOOGLE_CLIENT_ID` | Google OAuth client ID |
| `GOOGLE_CLIENT_SECRET` | Google OAuth client secret |
| `SESSION_SECRET` | Secret used to sign session JWTs |
| `REDIS_URL` | Redis connection string used by the rate limiter and Next.js |

## Scripts

| Script | Description |
| --- | --- |
| `pnpm dev:web` | Start the web development server |
| `pnpm dev:admin` | Start the admin development server |
| `pnpm build:web` | Generate Prisma client and build the web app |
| `pnpm build:admin` | Build the admin app |
| `pnpm start` | Start the production server |
| `pnpm lint` | Run ESLint |
| `pnpm db:generate` | Regenerate the Prisma client |
| `pnpm db:push` | Push the schema to the database |
| `pnpm db:push:test` | Push the schema to the test database |
| `pnpm db:test` | Test the database connection |
| `pnpm db:studio` | Open Prisma Studio |
| `pnpm test:unit` | Run unit tests |
| `pnpm test:component` | Run component tests |
| `pnpm test:integration` | Run integration tests |

## Database

Prisma reads `DATABASE_URL` through `prisma.config.ts`. Do not add the URL to `prisma/schema.prisma`.

The Prisma client is generated into `database/generated/prisma`.

To sync the schema to a dedicated test database, set `TEST_DATABASE_URL` in `.env.test` and run:

```bash
pnpm db:push:test
```

## Project structure

```
app/            Next.js routes (localized under [lang])
actions/        Server actions (auth, checkout, host applications)
database/       Prisma schema, client, repositories, scripts, tests
ui/             Components, features, sections, lib, styles
public/         Static assets
```

## Features

- Browse latest and featured experiences
- Search experiences by location, category, and filters
- Experience detail pages with timeline, features, reviews, and availability
- Booking and checkout flow (details, payment)
- User accounts
- Host application form
- Image upload for experiences
- Multi-language support (English, Persian) with RTL
- Mobile-first responsive layout

## Roadmap / To-Do

- [ ] Finish reset password flow (email link, token validation, new password)
- [ ] Complete booking flow (availability, payment, confirmation)
- [ ] Add login with mobile (phone number + OTP)
- [ ] Increase test coverage (unit, component, integration, E2E)
- [ ] CI/CD

## Trade-offs

- **Redis is optional.** The app supports Redis for caching and rate limiting, but it is disabled by default. The reason is budget: there is no VPS to host a Redis server.
- **Cost vs. speed.** With Redis (without VPS), some requests are slower. That is why Redis was removed in favor of Next.js runtime caching.

## Notes

- The app runs on `http://localhost:3000` by default.