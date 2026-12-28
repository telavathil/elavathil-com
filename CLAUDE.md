# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Branches: check this first

Personal portfolio at www.elavathil.com, deployed on Vercel. The code differs completely by branch:

- `main`: production. Only a static `index.html` plus docs; no `package.json`, no build step.
- `feat/nextjs-rebuild`: the Next.js rebuild, a 90s-cyberpunk terminal UI. All app work happens here. It deletes `index.html`.

Merging the rebuild into `main` is the production cutover and requires explicit user approval.

Leftover `node_modules/`, `.next/`, `next-env.d.ts` and `tsconfig.tsbuildinfo` on `main` are artifacts of the rebuild branch, not a sign that an app exists there. `main`'s `.gitignore` doesn't cover the last three, so don't commit them.

Everything below applies to `feat/nextjs-rebuild`.

## Commands

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm build
pnpm lint
pnpm tsc --noEmit   # type check (no package script for it)
```

There is no test framework, by decision in the phase 1 spec. Verification is a clean `pnpm tsc --noEmit`, `pnpm lint` and `pnpm build`, plus a browser check.

Node 22.22.2 is pinned in `.tool-versions` (asdf) and pnpm 11.0.9 in `package.json`. If the shell resolves an older Node, prefix commands with `PATH="$HOME/.asdf/installs/nodejs/22.22.2/bin:$PATH"`.

## Architecture

Next.js 16 App Router, React 19, strict TypeScript, Tailwind v4. The `@/*` import alias maps to the repo root.

**Each route simulates one shell command.** `app/layout.tsx` supplies the persistent chrome (background, scanlines, top nav, footer). Every page renders a `TerminalWindow` containing a `StarshipPrompt` with the "typed" command, the command's output, and a closing prompt with a blinking cursor. On every page except home, that last prompt holds a `cd ~` link back to `/`.

- `/` is `ls -la`, rendered by `EzaListing` from `HOME_LISTING`
- `/readme`, `/about` and `/zshrc` are `bat <file>`, rendered by `BatReadout` from files in `content/`, read with `readFileSync` at module load
- `/[folder]` is a "directory not yet indexed" stub
- `app/not-found.tsx` is a failed `cd`; it is the only client component, because it needs `usePathname`

**`content/listing.ts` drives both the home listing and folder routing.** `FOLDER_SLUGS` is derived from its `dir` entries and feeds `generateStaticParams` and the `/[folder]` allowlist, so adding a `dir` entry creates its route. A `file` or `config` entry needs its own page under `app/`. The size and date columns are hardcoded strings, not read from disk.

**Presentational components take plain data as props and know nothing about the current route.** This is deliberate: phase 2 adds a client `<Shell>` that parses real input and reuses these components as command-output renderers. Keep page logic out of them.

**Styling:** the "Neural Protocol" design tokens (colors, spacing, fonts, type scale) live in the `@theme` block of `app/globals.css`; there is no `tailwind.config.ts`. Use token utilities such as `text-primary-fixed-dim` or `p-terminal-padding` instead of raw values. CRT effects (`.scanlines`, `.crt-bloom`, `.terminal-glow`, `.glass-panel`, `.cursor-block`) are plain classes in the same file. `overflow: hidden` on `html, body` is intentional: only the `TerminalWindow` content area scrolls.

## Docs and design references

The spec and plan in `docs/superpowers/` explain intent, scope and phase 2 direction, but the code has since diverged. Trust the code where they conflict:

- `FileListing` and `FileReadout` became `EzaListing` and `BatReadout`
- `react-markdown` was dropped; `README.md` is shown as raw text with line numbers
- `TopNav` tabs and the `TerminalWindow` `pid` and status strip were removed

`design/` holds the original Stitch mockups. It is gitignored and exists only locally.
