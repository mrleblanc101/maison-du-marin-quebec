# Nuxt Minimal Starter

Look at the [Nuxt documentation](https://nuxt.com/docs/getting-started/introduction) to learn more.

## Setup

Make sure to install dependencies:

```bash
# npm
npm install

# pnpm
pnpm install

# yarn
yarn install

# bun
bun install
```

## Development Server

Start the development server on `http://localhost:3000`:

```bash
# npm
npm run dev

# pnpm
pnpm dev

# yarn
yarn dev

# bun
bun run dev
```

## Production

Build the application for production:

```bash
# npm
npm run build

# pnpm
pnpm build

# yarn
yarn build

# bun
bun run build
```

Locally preview production build:

```bash
# npm
npm run preview

# pnpm
pnpm preview

# yarn
yarn preview

# bun
bun run preview
```

## Deployment

The site is deployed to Cloudflare through its GitHub integration, with one
static project per language (one locale per domain):

| Domain                  | Locale | `SITE_LOCALE` |
| ----------------------- | ------ | ------------- |
| maisondumarinquebec.com | fr     | `fr`          |
| quebecseamensclub.com   | en     | unset or `en` |

Both projects build from the same repo with `pnpm generate` and serve
`.output/public`. `SITE_LOCALE` decides which locale is prerendered and which
domain is used for canonical and Open Graph URLs.

To build a given locale locally:

```bash
SITE_LOCALE=fr pnpm generate
```
