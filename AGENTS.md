<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

## Validation

- Run commands from the repository root.
- Lint with `npm exec eslint .`; the existing `npm run lint` script calls the removed `next lint` command.
- Check TypeScript with `npm exec tsc -- --noEmit`.
- Verify the production bundle with `npm run build`.
- There is no automated test suite or test script currently.
- For API integration checks, start `node backend/server.js` on port 5000 and `npm run dev` on port 3000, then request `http://localhost:3000/api/products` or `http://127.0.0.1:5000/api/products`.
- Validate backend syntax with `node --check backend/server.js`.
- Keep the Next App Router under `app/` and the Express API under `backend/`; check the existing route tree before adding links.
