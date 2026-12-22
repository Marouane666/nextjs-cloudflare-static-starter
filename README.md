> Full write-up with the build error I hit and how I fixed it:
> https://devtoolpick.com/guides/deploy-nextjs-cloudflare-free/
>
> What it costs to run (measured): https://devtoolpick.com/guides/cloudflare-workers-pricing/

# Next.js static starter for Cloudflare Workers

A minimal Next.js (App Router + TypeScript) site that builds to static files and deploys to **Cloudflare Workers for free**, with no OpenNext adapter and no server.

Built while deploying [DevToolPick](https://devtoolpick.com). The full write-up, including the error this config avoids, custom domains, HTTPS, redirects and free email, is here:

**[How I deployed a Next.js site on Cloudflare for free →](https://devtoolpick.com/guides/deploy-nextjs-cloudflare-free/)**

## Quick start

```bash
npm install
npm run dev        # local dev server at http://localhost:3000
npm run build      # static export to ./out
npm run preview    # build + serve ./out locally with Wrangler
npm run deploy     # build + deploy to Cloudflare Workers
```

Before deploying, change `"name"` in `wrangler.jsonc` (and `package.json`) to your project's name.

## Deploy from GitHub (recommended)

1. Push this repo to GitHub.
2. In the Cloudflare dashboard: **Workers & Pages → Create → Import a repository**.
3. Settings:
   - Build command: `npm run build`
   - Deploy command: `npx wrangler deploy`
4. Every push to `main` now builds and deploys automatically.

## Why this works (and the error it avoids)

Without a config file, `npx wrangler deploy` detects Next.js and tries to set up **OpenNext**, the adapter for server-rendered Next.js apps. On a static export that build fails with:

```
Error: ENOENT: no such file or directory, open '.next/standalone/.next/server/pages-manifest.json'
```

`wrangler.jsonc` fixes it by telling Wrangler to serve the static `./out` folder directly:

```jsonc
{
  "name": "nextjs-cloudflare-static-starter",
  "compatibility_date": "2026-10-19",
  "assets": {
    "directory": "./out",
    "not_found_handling": "404-page"
  }
}
```

And `next.config.ts` makes `next build` produce that folder:

```ts
const nextConfig = {
  output: "export",
  images: { unoptimized: true },
  trailingSlash: true,
};
```

## What's included

| File | Purpose |
|---|---|
| `next.config.ts` | Static export settings |
| `wrangler.jsonc` | Serves `./out` as static assets, custom 404 page |
| `public/_headers` | Long cache for hashed `/_next/static/*` files, basic security headers |
| `app/not-found.tsx` | Custom 404, exported as `404.html` |

## Limits of a static export

No API routes, server actions, middleware or per-request rendering. Pages are built once at build time. For server features, use the OpenNext Cloudflare adapter instead, or add a separate Worker for the dynamic parts.

## Custom domain

Cloudflare dashboard → your Worker → **Settings → Domains & Routes → Add → Custom domain**. Once it works, set `"workers_dev": false` in `wrangler.jsonc` so the site only lives at one address. The [guide](https://devtoolpick.com/guides/deploy-nextjs-cloudflare-free/) covers moving nameservers from a registrar like Namecheap.

## License

MIT
