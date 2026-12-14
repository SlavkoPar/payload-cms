# LolaCMS – Digital Care & Growth

Payload CMS 3 + Next.js site for LolaCMS. The service copy on the homepage is stored in the CMS and editable from the admin panel.

## Run it

Requires Node 22+, pnpm, and Docker (for the local Postgres database).

```bash
cp .env.example .env   # then set PAYLOAD_SECRET to a long random string
docker compose up -d   # starts Postgres on localhost:5432
pnpm install
pnpm dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin (the first visit asks you to create the admin user)

Data is stored in Postgres. Uploads go to `./media` locally, or to S3-compatible storage when `S3_BUCKET` is set.

## Content model

| Where in admin | What it holds |
| --- | --- |
| **Services** (collection) | One entry per service pillar: title, intro, optional second paragraph, the "Our services include" list, and an order number. |
| **Site Settings** (global) | Brand name, descriptor, tagline, and the "Your Digital Care Partner" section. |
| **Media**, **Users** | Uploads and admin accounts. |

On first start an empty database is filled with the starting content from [src/seed.ts](src/seed.ts). After that the seed never overwrites anything.

## Changing the content model

In development Payload updates the database schema automatically. Production applies the migrations in [src/migrations](src/migrations) on startup, so after changing a collection or global run:

```bash
pnpm payload migrate:create <name>
```

and commit the new files.

## Deploy to Render

[render.yaml](render.yaml) describes a Postgres database and a Node web service.

1. Create a bucket for uploads (Cloudflare R2 or AWS S3) and an access key for it.
2. In Render choose **New > Blueprint**, pick this repository, and fill in the `S3_*` values when asked. `S3_ENDPOINT` is only needed for R2 and other non-AWS providers.
3. When the deploy finishes, open `/admin` straight away and create the admin user.

## Scripts

- `pnpm dev` / `pnpm build` / `pnpm start`
- `pnpm generate:types` – regenerate `src/payload-types.ts` after changing collections or globals
- `pnpm test:int` – integration tests (Vitest)
- `pnpm test:e2e` – browser tests (Playwright)
