# Lingvo

Norwegian-first website translation SaaS. Phase 1 PoC: snippet + Worker translation API.

## Architecture

- `packages/worker` — Cloudflare Worker, `POST /v1/translate`, KV cache, Gemini backend
- `packages/snippet` — vanilla TS browser snippet (~< 15 KB), DOM traversal, MutationObserver, applies translations
- `e2e` — Playwright tests against the full stack

## Dev workflow

```bash
pnpm install
# Terminal 1
pnpm dev:worker
# Terminal 2
pnpm --filter snippet dev
# Terminal 3 — serve demo
pnpm dlx http-server packages/snippet/demo -p 5173
# All unit tests
pnpm test
# E2E (requires real GEMINI_API_KEY in packages/worker/.dev.vars)
pnpm e2e
```

## First-time setup (manual, requires Cloudflare account)

```bash
cd packages/worker
pnpm dlx wrangler login
pnpm dlx wrangler kv namespace create TRANSLATION_CACHE
pnpm dlx wrangler kv namespace create TRANSLATION_CACHE --preview
# Replace placeholder ids in wrangler.toml with the real ones from the output
echo "GEMINI_API_KEY=YOUR_KEY_HERE" > .dev.vars
```

## Deploy

```bash
cd packages/worker
pnpm dlx wrangler secret put GEMINI_API_KEY
pnpm deploy
```

## Configuration

The snippet reads config from `window.LingvoConfig` set BEFORE the snippet loads:

```html
<script>
  window.LingvoConfig = {
    apiUrl: "https://lingvo-worker.<account>.workers.dev",
    targetLang: "en"
  };
</script>
<script src="https://lingvo.no/v1/lingvo.js" async></script>
```

Skip translation for an element by adding `data-lingvo-skip`:

```html
<p data-lingvo-skip>Produktkode: ABC-123</p>
```
