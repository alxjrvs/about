# AGENTS.md

For every agent: Claude Code sessions, cloud threads, routines, bots.

This repo holds one thing: `about.md`, the canonical "About the dev" bio for every JRVS.works
site (owner, 2026-12-16). The `jrvs-works` org is the owner's personal software factory; this
is one of its shared sources.

## Rules

- **Edit the bio here, never on a site.** Sites read it at build through `loadAbout`
  (`@kithtown/core`, kith-town/kith-town). When this text changes, also update the kit's
  fallback copy (`ABOUT_FALLBACK` in `packages/core/src/about.ts`) in the same day, so
  offline builds match.
- **Keep the shape** (README, "The shape"): one `# Heading`, plain paragraphs, links only.
  `bun run check` enforces it.
- The words are the owner's. Never rewrite, shorten or "improve" them unless asked.
- Nothing else goes in this repo: no site, no build, no other text. Donation rules live in
  `jrvs-works/donations`.

## Checks and merging

`.github/workflows/ci.yml` calls the shared checks from
[jrvs-works/ci](https://github.com/jrvs-works/ci)@v1: Test (`bun run check`), Audit and Review.
Before you push: `bun run check`, then `/code-review` in Claude Code until it passes, then
`bun review-stamp stamp pass`. Never stamp without the review. Squash-merge only, with
conventional-commit titles (`docs(about):`, `ci:`).
