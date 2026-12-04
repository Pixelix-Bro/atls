# My App

Built with [ATLAS SSR](https://www.npmjs.com/package/@atssr/cli) · JavaScript · ssr (ssr)

```bash
yarn dev      # http://localhost:3000 (live reload, error overlay)
yarn build    # production build
yarn start      # serve the build
yarn format   # format .atls files
```

## Structure

- `src/routes/` — pages (`about.atls` → `/about`, `[id].atls` → `/:id`), `_layout.atls`, `_404.atls`
- `src/api/` — API endpoints (`health.ts` → `GET /api/health`)
- `src/server/` — server-only code (never sent to the browser)
- `src/server/db` — postgres access (parameterized queries); set `DATABASE_URL` in `.env`
- `src/components/Image.atls` — responsive optimized images (sharp)
- `public/` — static files
- `atls.config.mjs` — title, description, siteUrl (SEO), render modes, redirects, headers, security
- `.env` — secrets (git-ignored)

Before deploying set `siteUrl: 'https://your-domain'` in atls.config.mjs (canonical URLs, Open Graph, sitemap).
# atls
