# LolaCMS – Digital Care & Growth

Payload CMS 3 + Next.js site for LolaCMS. The service copy on the homepage is stored in the CMS and editable from the admin panel.

## Run it

Requires Node 22+ and pnpm.

```bash
cp .env.example .env   # then set PAYLOAD_SECRET to a long random string
pnpm install
pnpm dev
```

- Site: http://localhost:3000
- Admin: http://localhost:3000/admin (the first visit asks you to create the admin user)

Data is stored in a local SQLite file (`lolacms.db`), so no database server is needed.

## Content model

| Where in admin | What it holds |
| --- | --- |
| **Services** (collection) | One entry per service pillar: title, intro, optional second paragraph, the "Our services include" list, and an order number. |
| **Site Settings** (global) | Brand name, descriptor, tagline, and the "Your Digital Care Partner" section. |
| **Media**, **Users** | Uploads and admin accounts. |

On first start an empty database is filled with the starting content from [src/seed.ts](src/seed.ts). After that the seed never overwrites anything.

## Scripts

- `pnpm dev` / `pnpm build` / `pnpm start`
- `pnpm generate:types` – regenerate `src/payload-types.ts` after changing collections or globals
- `pnpm test:int` – integration tests (Vitest)
- `pnpm test:e2e` – browser tests (Playwright)
