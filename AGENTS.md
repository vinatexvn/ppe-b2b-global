# AGENTS.md — ppe-b2b-global

Public B2B website of VINATEX VN (VTGS · brand WORKX®) for PPE and workwear buyers worldwide. Buyers browse the catalogue and send an RFQ (request for quotation); quotations themselves are priced offline by the internal quoting tool, never on this site.

## Stack
- Next.js 16 (App Router), React 19, TypeScript in `strict` mode with `noUncheckedIndexedAccess`, Tailwind CSS 4, Vitest.
- Node.js >= 20.9. On the owner's Mac, Node lives in `~/.local/node/bin` (add it to `PATH`).

## Commands
| Task | Command |
|---|---|
| Install | `npm install` |
| Dev server | `npm run dev` |
| Unit tests | `npm test` |
| Type-check | `npm run typecheck` |
| Production build | `npm run build` |

Run tests and type-check before finishing any change.

## Layout
| Path | Holds |
|---|---|
| `src/app/` | Pages and route handlers; API routes in `src/app/api/` |
| `src/components/` | UI components |
| `src/data/` | Static catalogue data: products, SKUs, MOQ, sizes, colours, standards |
| `src/lib/rfq/` | RFQ types, validation and submission logic |
| `public/` | Images and static files |

## RFQ rules
- Required: company name, contact email, destination country (ISO 3166-1 alpha-2), at least one SKU line.
- Each SKU line: valid SKU from `src/data/`, integer quantity >= that SKU's MOQ, size/colour from the SKU's allowed lists.
- Validate on the server in `src/app/api/` even when the form already validated; never trust client input.
- Reject unknown fields; cap free-text length; strip HTML.
- Every validation rule has a unit test before any UI work uses it.

## Confidentiality (hard rule)
- Never put internal cost, margin, SAM minutes, CM cost or supplier names in code, data, comments, commits or responses. Fabric and supplier references use codes only (`TH-…`, `EXT-…`, `WX-…`, `VTGS-…`).
- Never show prices on the site unless a file in `src/data/` marks them as public list prices.
- No secrets in the repo; use environment variables and keep `.env*` out of git.

## Working rules
- Change `src/data/`, `src/lib/rfq/` and `src/app/api/` first; UI files only after types and tests pass.
- Prefer small typed functions over `any`; no `// @ts-ignore`.
- UI text in English; keep product names and standards (EN ISO, ANSI, QCVN) exactly as written in `src/data/`.
- Do not commit or push unless asked.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
