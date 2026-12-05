# puuid.com

The site index for [puuid.com](https://puuid.com): a landing page that links to every `*.puuid.com` site. Those sites are built from the repos in the [puuid-com](https://github.com/puuid-com) GitHub organization.

The list of sites lives in `src/lib/sites.ts`. Each entry has a subdomain prefix, a name, a one-line description, and optionally a standalone `alias` domain and the `repo` name in the GitHub organization (shown as a "source" link). `www.puuid.com` redirects to the apex (see `src/server.ts`).

## Develop

```bash
bun install      # also installs the git hooks
bun run dev      # http://localhost:3000
```

Pushing `main` runs every check, then deploys to Cloudflare Workers (`.githooks/pre-push`).
