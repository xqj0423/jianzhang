# AGENTS.md

Jianzhang （简账） is a personal ledger web app: manual entries, bill import,
category stats, calendar and daily views, edit/delete, backup/restore, and
iPhone screenshot OCR bookkeeping.

## Stack

- Frontend: HTML, CSS, vanilla JavaScript; system fonts; GSAP 3.15.0
- Vercel entry: Node.js 22, ES Modules, single Node Function (`api/index.mjs`)
- Backend: TypeScript, Node HTTP, esbuild, Tencent CloudBase SDK (`backend/src/`)
- Database: Tencent CloudBase document DB, gzip/base64 snapshots, revision checks

Browser -> Vercel same-origin API -> existing Tencent Cloud backend -> existing
CloudBase database. Do not create a second ledger or store entries in function
temp storage.

## Commands

Requires Node.js 22 and Python 3. Copy `.env.example` to `.env.local` first.

```bash
npm install
npm test            # synthetic data only, never touches the real ledger
npm run audit:public
npm run dev         # http://localhost:3000
```

## Rules

- Never commit real ledger data, tokens, or `.env.local` values.
- Tests must stay on synthetic `*.example` data with a mock backend.
- Frontend/API-only changes do not require redeploying `backend/`.
- Keep `BOOK_PUBLIC_ACCESS` unset or `false` in multi-user deployments.
