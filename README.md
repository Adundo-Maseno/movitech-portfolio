# MoviTech — Moses Adundo Portfolio (`getmovitech.com`)

Built with **SvelteKit (Svelte 5)**, **Drizzle ORM**, **Cloudflare D1**, and **Lucide Icons**.

## Local Development

```bash
npm install
npm run dev
```

On first run, local development automatically initializes `.data/movitech.sqlite` with Moses Adundo's case studies, technical articles, site settings, and a default admin account (`moses@getmovitech.com` / `MoviTech2027!` — change via `ADMIN_EMAIL` and `ADMIN_PASSWORD` in production).

## Verification

```bash
npm test
npm run check
npm run build
```

## Deploying to Cloudflare Pages + D1 (`getmovitech.com`)

1. Create the D1 database:
   ```bash
   npx wrangler d1 create movitech-db
   ```
2. Update `database_id` in `wrangler.jsonc` with the returned ID.
3. Apply migrations to production D1:
   ```bash
   npx wrangler d1 execute movitech-db --remote --file=./drizzle/0000_initial.sql
   ```
4. Set `ADMIN_EMAIL` and `ADMIN_PASSWORD` secrets in Cloudflare Pages (`Settings → Environment Variables`) and attach the `DB` D1 binding + custom domain `getmovitech.com`.
5. Build and deploy:
   ```bash
   npm run build
   npx wrangler pages deploy .svelte-kit/cloudflare --project-name=movitech-portfolio
   ```
