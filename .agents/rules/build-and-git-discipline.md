---
trigger: always_on
---

# Build & Git Discipline

## Rule: Never Run Full Production Builds After Every Change

**DO NOT** run `pnpm build`, `next build`, `npm run build`, or any equivalent full production build automatically after making code changes.

**When to run a build:**
- Only when the user explicitly says "push to git", "deploy", "build it", or similar
- Only when the user explicitly instructs a build check (e.g. "confirm it builds", "run a build")

**What to do instead after making changes:**
- Run `tsc --noEmit` for a fast TypeScript type-check if there is any doubt about types
- Let the Next.js dev server (`pnpm dev`) hot-reload handle live verification
- State clearly what was changed and that the dev server will reflect the update

**Rationale:** Full builds are slow (40–90s), block the terminal, and waste time when the dev server already provides instant feedback. Only build before commits/deploys.
