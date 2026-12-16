# about

The one "About the dev" text for every JRVS.works site: [`about.md`](about.md).
Edit it here and nowhere else.

## How sites read it

Sites on the Kith.town kit call `loadAbout()` from `@kithtown/core` at build time. It fetches
`about.md` from this repo's `main` and parses it into a heading and paragraphs of text and
links, which each site renders in its own look. When the fetch fails (no network, or the repo
is private and the build has no token), it uses the copy shipped inside the kit and says so in
the build log, so a build never breaks on it.

Today that is SalvageUnion.io's and Duality.town's About pages. A change here reaches them on
their next deploy.

## The shape

`about.md` is a contract its readers parse, so `bun run check` holds it to:

- one `# Heading` line first, used as the section's title;
- then one or more plain paragraphs, separated by blank lines;
- the only markup is a link, `[label](https://…)`. No bold, italics, lists, HTML or code.

```bash
bun install
bun run check   # what CI's Test runs
```
