# Next.js CLI Portfolio — Design Spec

**Date:** 2026-05-09
**Status:** Approved (brainstorming phase)
**Source design:** `design/stitch_cyberpunk_terminal_portfolio/` (extracted from Stitch handoff package)

## 1. Goal

Build the visual layer of a 90s-cyberpunk CLI-styled personal portfolio at `elavathil.com`, deployable to Vercel. This spec covers **phase 1** (visuals only). A real CLI parser is the eventual goal but is out of scope here; phase 1's component shapes are chosen to make phase 2 a refactor of state, not a rewrite of presentation.

## 2. Stack

- **Next.js 16**, App Router, TypeScript (strict)
- **Tailwind CSS v4** with Neural Protocol design tokens lifted into the config
- **Fonts** via `next/font/google`: Space Grotesk, JetBrains Mono, Space Mono
- **Markdown** for prose content; rendered with a minimal renderer (`react-markdown` or equivalent)
- **No state library, no client-side router beyond Next.js, no test framework yet** (smoke verification = `next build` + `tsc --noEmit`)

The Next.js app lives at the repo root. The placeholder `index.html` is removed. The `design/` folder stays in the repo as reference material.

## 3. File layout

```
elavathil-com/
├── app/
│   ├── layout.tsx          # fonts, <BackgroundLayer/>, <Scanlines/>, <TopNav/>, <Footer/>, children
│   ├── page.tsx            # ~/ home: boot lines + ls -F listing
│   ├── readme/page.tsx     # cat README.md
│   ├── about/page.tsx      # cat about_me.txt
│   ├── zshrc/page.tsx      # cat .zshrc
│   ├── [folder]/page.tsx   # stub for personal_projects/, work_projects/, leadership/
│   └── globals.css         # scanlines, crt-bloom, terminal-glow, glass-panel, cursor-block, glitch-hover
├── components/
│   ├── TerminalWindow.tsx
│   ├── TopNav.tsx
│   ├── Footer.tsx
│   ├── BackgroundLayer.tsx
│   ├── Scanlines.tsx
│   ├── FileListing.tsx
│   └── FileReadout.tsx
├── content/
│   ├── about_me.txt        # plaintext
│   ├── README.md           # markdown
│   ├── .zshrc              # plaintext (real dotfile name)
│   └── listing.ts          # FileListing entries (folders + files)
├── public/
│   └── images/
│       ├── streetscape-desktop.png   # 16:9
│       ├── streetscape-mobile.png    # 9:16
│       └── streetscape-tablet.png    # 4:3
├── design/                 # local reference only — gitignored; source zip archived at ~/Documents/elavathil-com-design-source.zip
├── docs/superpowers/specs/ # this spec lives here
├── tailwind.config.ts
├── next.config.ts
├── tsconfig.json
└── package.json
```

The dotfile `content/.zshrc` is intentional. Modern Next.js bundling handles it; if a tooling glob excludes it during the build, surface the issue (do not rename silently).

## 4. Component contracts

All components are server components unless explicitly marked client.

| Component | Type | Responsibility | Props |
|---|---|---|---|
| `BackgroundLayer` | server | Fixed full-viewport image. `<picture>` with three `<source media>` entries for 16:9 / 9:16 / 4:3. `object-cover`, opacity 0.6, slight blur. `z-index: -1`. | none |
| `Scanlines` | server | Fixed decorative overlay; 1px/3px gradient pattern; `pointer-events: none`; `z-index: 100` | none |
| `TopNav` | server | Fixed top bar with `[DIR: …]` breadcrumb, label-caps tabs (CONSOLE/TELEMETRY/LOGS), `[× _ □]` window-controls badge | `dir: string`, `active?: 'console' \| 'telemetry' \| 'logs'` |
| `Footer` | server | Fixed bottom bar: `SYS_OS v4.2.0 // NO_RIGHTS_RESERVED`, `GIT:MAIN`, `SSH:PORT_22`, `LOG_OUT` | none |
| `TerminalWindow` | server | Glass panel: title bar (traffic-light dots + `zsh — node-vXX`), content slot, status strip (network indicator, queue, latency) | `title: string`, `pid: number`, `children: ReactNode` |
| `FileListing` | server | Renders the `ls -F` grid with folder/file/config icons | `entries: ListingEntry[]` |
| `FileReadout` | server | Renders `cat <name>` header followed by content (markdown or plaintext) | `filename: string`, `children: ReactNode` |

```ts
type ListingEntry =
  | { kind: 'dir';    name: string; href?: string }   // green/cyan, trailing slash
  | { kind: 'file';   name: string; href: string }    // bright primary
  | { kind: 'config'; name: string; href: string }    // muted outline (.zshrc)
```

All visual effects live as Tailwind utilities in `globals.css`:
- `.scanlines`, `.crt-bloom`, `.terminal-glow`, `.glass-panel`, `.cursor-block`, `.neon-border-pulse`, `.glitch-hover`
- Keyframes: `blink` (1Hz), `glitch` (translate jitter)

## 5. Routing & navigation

Phase 1 uses real Next.js routes (App Router):

- `/` — home; `TerminalWindow` with simulated boot output + `<FileListing entries={listing} />`
- `/readme` — `<FileReadout filename="README.md">{markdown}</FileReadout>`
- `/about` — `<FileReadout filename="about_me.txt">{plaintext}</FileReadout>`
- `/zshrc` — `<FileReadout filename=".zshrc">{plaintext}</FileReadout>`
- `/[folder]` — dynamic stub for `personal_projects`, `work_projects`, `leadership`; `generateStaticParams` enumerates the allowed values; renders one line: `ls: <name>: directory not yet indexed`

Each readout page renders a final prompt line with a `[← back]` `<Link>` to `/`. Folder entries in the home listing link to `/[folder]` via the same `href` mechanism.

The shared `layout.tsx` mounts `BackgroundLayer`, `Scanlines`, `TopNav`, `Footer`, and renders `{children}` inside a centered `<main>` so the terminal window persists visually across navigations (page-level transitions handled by Next.js's default).

## 6. Content

All content is placeholder for phase 1, structured to be replaceable by editing files in `content/` without touching components.

- `content/about_me.txt` — plaintext bio paragraph (placeholder)
- `content/README.md` — markdown describing what this site is, navigation hints (placeholder)
- `content/.zshrc` — plaintext sample with `export PATH=…`, `alias …`, comments (placeholder; should *look* like a real zshrc)
- `content/listing.ts` — typed array of `ListingEntry` items matching the home-screen grid

## 7. Design tokens (Neural Protocol → Tailwind)

Lift the full palette from `design/.../neural_protocol/DESIGN.md` and the `tailwind.config` block in the mockup HTML. Declare tokens via the installed Tailwind version's recommended approach: `tailwind.config.ts` `theme.extend` for v3, or a `@theme` block in `app/globals.css` for v4. Either way the same token *names* are exposed to utilities. Required:
- Colors: `surface*`, `primary*`, `secondary*`, `tertiary*`, `error*`, `outline*`, `on-*` variants — full set from the design system
- Spacing: `unit: 4px`, `gutter: 16px`, `terminal-padding: 20px`, `container-max: 1440px`
- Type scales: `terminal-code`, `label-caps`, `display-lg`, `headline-md`, `watermark`
- Font families: `terminal-code` → JetBrains Mono, `label-caps` → Space Mono, `display-lg`/`headline-md`/`watermark` → Space Grotesk
- Border radius: default `0.25rem`, `lg: 0.5rem`, `xl: 0.75rem`, `full: 9999px`

## 8. Responsive behavior

- Single landscape layout for desktop ≥1024px (mockup is 95% width, max 1100px)
- Tablet (768–1023px): same window, narrower padding, swap to 4:3 background
- Mobile (<768px): window goes full-width minus 16px gutter, smaller type scale, swap to 9:16 background
- Keep `overflow: hidden` on body to preserve the "single screen" terminal feel; only the inner content area scrolls

## 9. Phase-2 readiness (forward-looking, not in this build)

Components in §4 take pure data as props and never know about routing. Phase 2 introduces a `<Shell>` client component that:
- Holds `history: HistoryEntry[]` in state
- Parses input on submit; appends an entry containing the rendered output node
- Reuses `FileListing` / `FileReadout` as output renderers for `ls` / `cat`
- Phase-1 routes collapse into command handlers; no presentational rewrites needed

## 10. Out of scope (YAGNI for phase 1)

- CLI parser, command history, tab completion, keyboard input
- Sound design / audio cues
- Glitch transitions between screens (utility class is defined but not wired beyond hover)
- Real bio / project / config content (placeholder only)
- Test framework (verification = `next build` + `tsc --noEmit` clean)
- Analytics, SEO beyond a basic `metadata` export
- Folder content pages (stub-only this pass)

## 11. Acceptance criteria

- `pnpm install && pnpm build` succeeds with zero type errors
- `pnpm dev` renders the four screens with all visual effects (scanlines, CRT bloom, glow, glass panel, blinking cursor)
- Background image swaps correctly across desktop / tablet / mobile breakpoints (verified in DevTools device emulation)
- Folder/file links from `/` navigate to the corresponding routes; `[← back]` returns to `/`
- Stub folder routes render the "directory not yet indexed" line
- No console errors in the browser
- The placeholder `index.html` is removed; `design/` folder is preserved
