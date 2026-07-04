# Rem

Dreams, surfaced anonymously — before they fade.

A mobile-first dream journal built from the "Rem v2" Claude Design project. Post a dream anonymously, tag how it felt (lucid, recurring, unsettling, prophetic), rate how clearly you remember it, and browse tonight's feed. The clarity rating drives the visuals: hazier memories render blurrier and more washed out. Tap "I felt this too" to resonate with a dream.

## Stack

- **Next.js** (App Router, TypeScript) with server actions
- **Turso** (libSQL) via `@libsql/client` — set `TURSO_DATABASE_URL` + `TURSO_AUTH_TOKEN`; without them it falls back to a local file database at `data/rem.db` (zero-config dev). Schema and seed dreams are created automatically on first query.
- No auth; "felt" state is remembered per-browser in localStorage
- All animations are hand-copied CSS keyframes from the design (drifting ink blobs, rising motes, breathing wordmark, shimmer text, film grain, parallax feed)

## Run

```bash
npm install
npm run dev        # http://localhost:3000
```

Production:

```bash
npm run build
npm start
```

The database seeds itself with four dreams on first launch. Locally, delete `data/` to reset.

## Deploy to Vercel

1. Create a Turso database: `turso db create rem`
2. Copy `.env.example` → set `TURSO_DATABASE_URL` (`turso db show rem --url`) and `TURSO_AUTH_TOKEN` (`turso db tokens create rem`) as environment variables in the Vercel project.
3. Deploy. The schema and seed rows are created on the first request.

## Structure

- `app/page.tsx` — feed
- `app/dream/[id]/page.tsx` — dream detail (clarity slider, felt toggle)
- `app/capture/page.tsx` — capture a new dream
- `app/actions.ts` — server actions (create dream, toggle felt)
- `lib/db.ts` — Turso/libSQL client, schema, seed, queries
- `lib/dream.ts` — domain helpers (clarity words, blur math, tag palette)
- `components/` — screens + ambient atmosphere (blobs, motes, grain)
