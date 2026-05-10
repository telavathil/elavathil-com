# Next.js CLI Portfolio (Phase 1: Visuals) Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build the visual layer of a 90s-cyberpunk CLI portfolio as a Next.js 15 app deployable to Vercel — four screens (`~/`, `README.md`, `about_me.txt`, `.zshrc`) plus stub folder routes — matching the Stitch Neural Protocol design system.

**Architecture:** Next.js 15 App Router with TypeScript. Tailwind v4 with Neural Protocol tokens declared in CSS via `@theme`. All page components are server components; presentational components take pure data as props so phase 2 (CLI parser) can reuse them as command-output renderers without rewriting.

**Tech Stack:** Next.js 15, TypeScript (strict), Tailwind CSS v4, `next/font` (Space Grotesk, JetBrains Mono, Space Mono), `react-markdown` for markdown content, pnpm.

**Spec:** `docs/superpowers/specs/2026-05-09-nextjs-cli-portfolio-design.md`

**Prerequisites:**
- Run all commands from repo root `/Users/tobinelavathil/dev/elavathil-com`.
- `pnpm` must be installed (`brew install pnpm` if missing).

**Tool versions:**
- Node and pnpm are pinned via `.tool-versions` (asdf format) and `packageManager` in `package.json`. Required: Node `22.22.2`, pnpm `11.0.9`.
- **PATH workaround for this session only:** the launching shell baked an older Node (22.6.0) into `PATH` ahead of the asdf shim, so `.tool-versions` doesn't take effect for inherited shells. Until you start a fresh terminal, prefix every `node`, `pnpm`, `npx`, or `pnpm dlx` invocation with:

  ```bash
  PATH="$HOME/.asdf/installs/nodejs/22.22.2/bin:$PATH" <command>
  ```

  Verify with: `PATH="$HOME/.asdf/installs/nodejs/22.22.2/bin:$PATH" node --version` → `v22.22.2`.

**Branch & deployment strategy:**
All work in this plan happens on a feature branch (`feat/nextjs-rebuild`). `main` continues to hold only `index.html`, so Vercel keeps serving the existing static site at www.elavathil.com unchanged. Pushing the feature branch may trigger a Vercel preview deploy at a separate URL (e.g., `elavathil-com-git-feat-nextjs-rebuild-<team>.vercel.app`) — this is expected and does **not** affect the apex domain. Cutover to production happens later by merging the branch into `main` (out of scope for this plan; explicit user approval required).

---

## Task 0: Create the feature branch

**Files:** none (git only)

- [ ] **Step 1: Confirm spec is committed and tree is clean**

```bash
git status
git log --oneline -3
```

Expected: working tree clean; recent commits include the spec doc and (optional) this plan doc.

- [ ] **Step 2: Create and switch to the feature branch**

```bash
git checkout -b feat/nextjs-rebuild
git branch --show-current
```

Expected output of `git branch --show-current`: `feat/nextjs-rebuild`.

- [ ] **Step 3: Sanity-check `index.html` is still present on this branch**

```bash
ls index.html
```

Expected: `index.html` exists. (We delete it in Task 1 — but only on this branch, not on `main`.)

No commit yet — branch creation is a git-state change only.

---

## Task 1: Scaffold Next.js into the existing repo

**Files:**
- Delete: `index.html` (root placeholder)
- Create (via scaffold): `package.json`, `pnpm-lock.yaml`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `next-env.d.ts`, `app/layout.tsx`, `app/page.tsx`, `app/globals.css`, `app/favicon.ico`, `public/*.svg` (default Next.js assets — we'll trim later)
- Modify: `.gitignore`

`create-next-app` refuses non-empty target directories, so we scaffold to a sibling temp dir and copy the files into place, preserving our existing `.git`, `design/`, and `docs/`.

- [ ] **Step 1: Confirm we're on the feature branch, then remove the placeholder**

```bash
git branch --show-current
# Expect: feat/nextjs-rebuild  (Task 0 must be complete)

git status
# Expect: working tree clean

rm index.html
```

Removing `index.html` is intentional — it's branch-local. `main` still has the file, so www.elavathil.com keeps serving it until the eventual cutover (Task 12, Step 6).

- [ ] **Step 2: Scaffold Next.js to a temp dir**

```bash
pnpm dlx create-next-app@latest /tmp/elavathil-scaffold \
  --typescript \
  --tailwind \
  --app \
  --eslint \
  --no-src-dir \
  --no-turbopack \
  --import-alias "@/*" \
  --use-pnpm \
  --skip-install
```

Expected: scaffold completes with `Success! Created elavathil-scaffold at /tmp/elavathil-scaffold`.

- [ ] **Step 3: Copy scaffold files into the repo (skip its .git and README)**

```bash
rsync -a \
  --exclude='.git/' \
  --exclude='README.md' \
  --exclude='node_modules/' \
  /tmp/elavathil-scaffold/ \
  /Users/tobinelavathil/dev/elavathil-com/

rm -rf /tmp/elavathil-scaffold
```

- [ ] **Step 4: Merge .gitignore additions**

Open `.gitignore` and ensure these lines are present (the scaffold may add some; keep both sets):

```gitignore
# dependencies
node_modules/
.pnp
.pnp.*

# next.js
.next/
out/

# production
build/

# misc
.DS_Store
*.pem

# debug
npm-debug.log*
yarn-debug.log*
yarn-error.log*
.pnpm-debug.log*

# env files
.env*.local

# vercel
.vercel

# typescript
*.tsbuildinfo
next-env.d.ts
```

- [ ] **Step 5: Pin pnpm via Corepack in `package.json`**

Open `package.json` (just created by the scaffold) and add a top-level `packageManager` field:

```json
"packageManager": "pnpm@11.0.9"
```

Place it next to `"name"`/`"version"` near the top of the object. This locks the pnpm version Corepack will use; combined with `.tool-versions` (already at the repo root with `nodejs 22.22.2`), the toolchain is fully reproducible.

- [ ] **Step 6: Install dependencies**

```bash
PATH="$HOME/.asdf/installs/nodejs/22.22.2/bin:$PATH" pnpm install
```

Expected: completes without errors; `node_modules/` and `pnpm-lock.yaml` exist.

- [ ] **Step 7: Verify scaffold builds and types**

```bash
PATH="$HOME/.asdf/installs/nodejs/22.22.2/bin:$PATH" pnpm tsc --noEmit
PATH="$HOME/.asdf/installs/nodejs/22.22.2/bin:$PATH" pnpm build
```

Expected: both exit 0. `pnpm build` prints `Route /` and finishes with "Compiled successfully".

- [ ] **Step 8: Commit**

```bash
git add -A
git commit -m "feat: scaffold Next.js 15 app with Tailwind v4 and TypeScript"
```

---

## Task 2: Wire Neural Protocol design tokens into Tailwind v4

**Files:**
- Modify: `app/globals.css` (replace scaffold's `@theme` block)
- Modify: `app/layout.tsx` (load three Google fonts via `next/font`, set `lang="en"`, set `<body>` classes)

Tailwind v4 reads design tokens from `@theme` in CSS. We map every Neural Protocol color/spacing/font token to a CSS custom property; Tailwind generates utilities (`bg-surface`, `text-primary-fixed-dim`, `p-terminal-padding`, `font-terminal-code`, `text-terminal-code`, etc.).

- [ ] **Step 1: Replace `app/globals.css`**

```css
@import "tailwindcss";

@theme {
  /* Neural Protocol — colors */
  --color-surface: #0c1609;
  --color-surface-dim: #0c1609;
  --color-surface-bright: #313c2c;
  --color-surface-container-lowest: #071105;
  --color-surface-container-low: #141e10;
  --color-surface-container: #182214;
  --color-surface-container-high: #222d1e;
  --color-surface-container-highest: #2d3828;
  --color-on-surface: #d9e7d0;
  --color-on-surface-variant: #b9ccaf;
  --color-inverse-surface: #d9e7d0;
  --color-inverse-on-surface: #283324;
  --color-outline: #84967c;
  --color-outline-variant: #3b4b35;
  --color-surface-tint: #02e600;
  --color-primary: #eaffde;
  --color-on-primary: #013a00;
  --color-primary-container: #00ff00;
  --color-on-primary-container: #027100;
  --color-inverse-primary: #026e00;
  --color-secondary: #ffffff;
  --color-on-secondary: #003737;
  --color-secondary-container: #00fbfb;
  --color-on-secondary-container: #007070;
  --color-tertiary: #fff6f9;
  --color-on-tertiary: #5b005b;
  --color-tertiary-container: #ffcdf4;
  --color-on-tertiary-container: #ac00ac;
  --color-error: #ffb4ab;
  --color-on-error: #690005;
  --color-error-container: #93000a;
  --color-on-error-container: #ffdad6;
  --color-primary-fixed: #77ff61;
  --color-primary-fixed-dim: #02e600;
  --color-on-primary-fixed: #002200;
  --color-on-primary-fixed-variant: #015300;
  --color-secondary-fixed: #00fbfb;
  --color-secondary-fixed-dim: #00dddd;
  --color-on-secondary-fixed: #002020;
  --color-on-secondary-fixed-variant: #004f4f;
  --color-tertiary-fixed: #ffd7f5;
  --color-tertiary-fixed-dim: #ffabf3;
  --color-on-tertiary-fixed: #380038;
  --color-on-tertiary-fixed-variant: #810081;
  --color-background: #0c1609;
  --color-on-background: #d9e7d0;
  --color-surface-variant: #2d3828;

  /* Spacing */
  --spacing-unit: 4px;
  --spacing-gutter: 16px;
  --spacing-terminal-padding: 20px;
  --spacing-container-max: 1440px;

  /* Font families (set from layout via CSS variables) */
  --font-terminal-code: var(--font-jetbrains-mono), ui-monospace, monospace;
  --font-label-caps: var(--font-space-mono), ui-monospace, monospace;
  --font-display-lg: var(--font-space-grotesk), system-ui, sans-serif;
  --font-headline-md: var(--font-space-grotesk), system-ui, sans-serif;
  --font-watermark: var(--font-space-grotesk), system-ui, sans-serif;

  /* Type scale */
  --text-terminal-code: 14px;
  --text-terminal-code--line-height: 1.6;
  --text-terminal-code--font-weight: 400;
  --text-label-caps: 12px;
  --text-label-caps--line-height: 1;
  --text-label-caps--letter-spacing: 0.2em;
  --text-label-caps--font-weight: 700;
  --text-headline-md: 32px;
  --text-headline-md--line-height: 1.2;
  --text-headline-md--font-weight: 600;
  --text-display-lg: 72px;
  --text-display-lg--line-height: 1.1;
  --text-display-lg--letter-spacing: -0.05em;
  --text-display-lg--font-weight: 700;
  --text-watermark: 120px;
  --text-watermark--line-height: 1;
  --text-watermark--font-weight: 900;
}

/* Effects */
.scanlines {
  position: fixed;
  inset: 0;
  background:
    linear-gradient(rgba(18, 16, 16, 0) 50%, rgba(0, 0, 0, 0.25) 50%),
    linear-gradient(90deg, rgba(255, 0, 0, 0.06), rgba(0, 255, 0, 0.02), rgba(0, 0, 255, 0.06));
  background-size: 100% 3px, 3px 100%;
  pointer-events: none;
  z-index: 100;
}
.crt-bloom {
  filter: blur(0.45px) brightness(1.1) contrast(1.1);
}
.terminal-glow {
  text-shadow: 0 0 8px rgba(2, 230, 0, 0.6);
}
.glass-panel {
  backdrop-filter: blur(12px);
  background: rgba(12, 22, 9, 0.85);
}
.neon-border-pulse {
  box-shadow: 0 0 15px rgba(2, 230, 0, 0.15);
}
.cursor-block {
  display: inline-block;
  width: 8px;
  height: 1.2em;
  background-color: #02e600;
  vertical-align: middle;
  animation: blink 1s step-end infinite;
}
@keyframes blink {
  50% { opacity: 0; }
}
.glitch-hover:hover {
  animation: glitch 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94) both infinite;
}
@keyframes glitch {
  0%   { transform: translate(0); }
  20%  { transform: translate(-2px,  2px); }
  40%  { transform: translate(-2px, -2px); }
  60%  { transform: translate( 2px,  2px); }
  80%  { transform: translate( 2px, -2px); }
  100% { transform: translate(0); }
}

html, body {
  height: 100%;
  overflow: hidden;
}
body {
  background-color: #050505;
}
```

- [ ] **Step 2: Replace `app/layout.tsx`**

```tsx
import type { Metadata } from "next";
import { Space_Grotesk, JetBrains_Mono, Space_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["300", "700", "900"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: "SYS_OS // TERMINAL",
  description: "Tobin Elavathil — terminal portfolio.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${spaceMono.variable} bg-background text-on-surface font-terminal-code text-terminal-code`}
      >
        {children}
      </body>
    </html>
  );
}
```

- [ ] **Step 3: Replace `app/page.tsx` with a smoke test that exercises tokens**

```tsx
export default function Home() {
  return (
    <main className="p-terminal-padding">
      <h1 className="font-display-lg text-display-lg text-primary-fixed-dim terminal-glow">
        SYS_OS
      </h1>
      <p className="font-label-caps text-label-caps text-secondary-fixed-dim">
        TOKEN SMOKE TEST
      </p>
      <div className="glass-panel p-gutter mt-gutter border border-primary-fixed-dim/30">
        <span className="text-primary-fixed">root@sys_node</span>
        :<span className="text-on-secondary-container">~</span>${" "}
        <span className="cursor-block" />
      </div>
    </main>
  );
}
```

- [ ] **Step 4: Verify**

```bash
pnpm tsc --noEmit
pnpm build
pnpm dev
```

Open `http://localhost:3000`. Expected: dark green background, "SYS_OS" header glowing in matrix green, "TOKEN SMOKE TEST" in tracked-out cyan caps, glass panel with prompt and a blinking cursor block. Kill `pnpm dev` after verification.

- [ ] **Step 5: Commit**

```bash
git add -A
git commit -m "feat: wire Neural Protocol tokens, fonts, and CRT effects"
```

---

## Task 3: Copy background images and add image helper

**Files:**
- Create: `public/images/streetscape-desktop.png`, `public/images/streetscape-tablet.png`, `public/images/streetscape-mobile.png`

The Stitch package contains four ~1500–2000px streetscape variants. Map them to viewport aspect ratios per spec §8.

Image dimensions in `design/stitch_cyberpunk_terminal_portfolio/` are pre-verified:

| Source dir | Dimensions | Role |
|---|---|---|
| `high_resolution_..._stephenson_s_3/screen.png` | 1376 × 768 (16:9) | desktop |
| `high_resolution_..._stephenson_s_2/screen.png` | 1200 × 896 (~4:3) | tablet |
| `high_resolution_..._stephenson_s_1/screen.png` | 768 × 1376 (9:16) | mobile |

- [ ] **Step 1: Copy them into `public/images/` with canonical names**

```bash
mkdir -p public/images

cp "design/stitch_cyberpunk_terminal_portfolio/high_resolution_1990s_cgi_futuristic_streetscape_inspired_by_neal_stephenson_s_3/screen.png" public/images/streetscape-desktop.png
cp "design/stitch_cyberpunk_terminal_portfolio/high_resolution_1990s_cgi_futuristic_streetscape_inspired_by_neal_stephenson_s_2/screen.png" public/images/streetscape-tablet.png
cp "design/stitch_cyberpunk_terminal_portfolio/high_resolution_1990s_cgi_futuristic_streetscape_inspired_by_neal_stephenson_s_1/screen.png" public/images/streetscape-mobile.png

ls -la public/images/
```

Expected: three PNGs (~1.5MB, ~1.6MB, ~1.5MB).

- [ ] **Step 2: Verify build still passes (should be no-op for the build)**

```bash
pnpm build
```

- [ ] **Step 3: Commit**

```bash
git add public/images/
git commit -m "feat: add streetscape backgrounds for desktop/tablet/mobile"
```

---

## Task 4: Build `Scanlines` and `BackgroundLayer` components

**Files:**
- Create: `components/Scanlines.tsx`
- Create: `components/BackgroundLayer.tsx`

Both are pure presentational, server components, no props. `BackgroundLayer` uses a native `<picture>` element with media queries to swap assets — Next.js's `<Image>` doesn't support art direction the way `<picture>` does, and we want different *images* per breakpoint, not just resizing.

- [ ] **Step 1: Create `components/Scanlines.tsx`**

```tsx
export function Scanlines() {
  return <div className="scanlines" aria-hidden="true" />;
}
```

- [ ] **Step 2: Create `components/BackgroundLayer.tsx`**

```tsx
export function BackgroundLayer() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden"
      aria-hidden="true"
    >
      <picture>
        <source
          media="(max-aspect-ratio: 3/4)"
          srcSet="/images/streetscape-mobile.png"
        />
        <source
          media="(max-aspect-ratio: 5/4)"
          srcSet="/images/streetscape-tablet.png"
        />
        <img
          src="/images/streetscape-desktop.png"
          alt=""
          className="h-full w-full scale-105 object-cover opacity-60 blur-md"
        />
      </picture>
    </div>
  );
}
```

- [ ] **Step 3: Mount both in `app/layout.tsx`**

Replace the `<body>` JSX in `app/layout.tsx` with:

```tsx
<body
  className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${spaceMono.variable} bg-background text-on-surface font-terminal-code text-terminal-code`}
>
  <BackgroundLayer />
  <Scanlines />
  {children}
</body>
```

And add the imports at the top of the file:

```tsx
import { BackgroundLayer } from "@/components/BackgroundLayer";
import { Scanlines } from "@/components/Scanlines";
```

- [ ] **Step 4: Verify**

```bash
pnpm tsc --noEmit
pnpm build
pnpm dev
```

At `http://localhost:3000`: streetscape image visible behind the smoke-test content, scanlines overlay covering the whole viewport. Resize the window narrower than 3:4 → image swaps to mobile asset. Kill `pnpm dev`.

- [ ] **Step 5: Commit**

```bash
git add components/ app/layout.tsx
git commit -m "feat: add scanlines overlay and responsive streetscape background"
```

---

## Task 5: Build `TopNav` and `Footer`

**Files:**
- Create: `components/TopNav.tsx`
- Create: `components/Footer.tsx`
- Modify: `app/layout.tsx` (mount both)

- [ ] **Step 1: Create `components/TopNav.tsx`**

```tsx
type Tab = "console" | "telemetry" | "logs";

interface TopNavProps {
  dir: string;
  active?: Tab;
}

const TABS: Tab[] = ["console", "telemetry", "logs"];

export function TopNav({ dir, active = "console" }: TopNavProps) {
  return (
    <nav className="fixed top-0 left-0 z-50 flex h-12 w-full items-center justify-between border-b border-outline-variant bg-surface/80 px-terminal-padding py-2 shadow-[0_0_15px_rgba(2,230,0,0.15)] backdrop-blur-xl">
      <div className="flex items-center gap-3">
        <span className="font-terminal-code text-terminal-code text-primary-fixed-dim">
          [DIR: {dir}]
        </span>
      </div>
      <div className="flex items-center gap-6">
        <div className="flex gap-4">
          {TABS.map((tab) => {
            const isActive = tab === active;
            return (
              <span
                key={tab}
                className={
                  isActive
                    ? "glitch-hover cursor-pointer font-label-caps text-label-caps tracking-widest text-primary-fixed brightness-125"
                    : "cursor-pointer px-2 font-label-caps text-label-caps tracking-widest text-outline transition-colors duration-200 hover:bg-surface-bright/50"
                }
              >
                {tab.toUpperCase()}
              </span>
            );
          })}
        </div>
        <div className="rounded-sm border border-outline-variant bg-surface-container px-3 py-0.5 font-terminal-code text-terminal-code text-primary-fixed-dim">
          [ × _ □ ]
        </div>
      </div>
    </nav>
  );
}
```

- [ ] **Step 2: Create `components/Footer.tsx`**

```tsx
const STATUS_LINKS = ["GIT:MAIN", "SSH:PORT_22", "LOG_OUT"];

export function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 z-50 flex h-8 w-full items-center justify-between border-t border-outline-variant/30 bg-surface-container-lowest/90 px-terminal-padding py-1 backdrop-blur-md">
      <div className="font-label-caps text-label-caps tracking-widest text-on-tertiary-container">
        SYS_OS v4.2.0 // NO_RIGHTS_RESERVED
      </div>
      <div className="flex items-center gap-8">
        {STATUS_LINKS.map((label) => (
          <span
            key={label}
            className="cursor-pointer font-terminal-code text-terminal-code uppercase text-outline-variant transition-all hover:text-secondary"
          >
            {label}
          </span>
        ))}
      </div>
    </footer>
  );
}
```

- [ ] **Step 3: Mount both in `app/layout.tsx`**

The body of `app/layout.tsx` becomes:

```tsx
<body
  className={`${spaceGrotesk.variable} ${jetbrainsMono.variable} ${spaceMono.variable} bg-background text-on-surface font-terminal-code text-terminal-code`}
>
  <BackgroundLayer />
  <Scanlines />
  <TopNav dir="/USER/PORTFOLIO/SRC" />
  <main className="relative flex h-screen w-screen items-center justify-center pb-8 pt-12">
    {children}
  </main>
  <Footer />
</body>
```

Add the imports:

```tsx
import { TopNav } from "@/components/TopNav";
import { Footer } from "@/components/Footer";
```

- [ ] **Step 4: Verify**

```bash
pnpm tsc --noEmit
pnpm build
pnpm dev
```

At `http://localhost:3000`: top bar with `[DIR: /USER/PORTFOLIO/SRC]` left and `CONSOLE TELEMETRY LOGS [× _ □]` right; bottom bar with `SYS_OS v4.2.0 …` left and the three status links right; both have backdrop blur. Kill `pnpm dev`.

- [ ] **Step 5: Commit**

```bash
git add components/TopNav.tsx components/Footer.tsx app/layout.tsx
git commit -m "feat: add fixed top nav and footer chrome"
```

---

## Task 6: Build `TerminalWindow` shell

**Files:**
- Create: `components/TerminalWindow.tsx`

Glass panel with traffic-light dots, title bar (`zsh — node-vXX`), content slot, and a status footer (network/queue/latency). Sized at 95% width, max 1100px, 80% height — matching the mockup.

- [ ] **Step 1: Create `components/TerminalWindow.tsx`**

```tsx
import type { ReactNode } from "react";

interface TerminalWindowProps {
  title: string;
  pid: number;
  children: ReactNode;
}

export function TerminalWindow({ title, pid, children }: TerminalWindowProps) {
  return (
    <div className="glass-panel crt-bloom neon-border-pulse flex h-[80%] w-[95%] max-w-[1100px] flex-col overflow-hidden rounded-lg border border-primary-fixed-dim/30">
      <div className="flex items-center justify-between border-b border-outline-variant bg-surface-container-highest/40 px-terminal-padding py-2">
        <div className="flex items-center gap-4">
          <div className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full border border-error bg-error/80" />
            <span className="h-2.5 w-2.5 rounded-full border border-tertiary-fixed bg-tertiary-fixed-dim/80" />
            <span className="h-2.5 w-2.5 rounded-full border border-primary-fixed bg-primary-fixed-dim/80" />
          </div>
          <span className="font-label-caps text-[11px] uppercase tracking-widest text-on-surface-variant/70">
            {title}
          </span>
        </div>
        <div className="flex items-center gap-3 font-terminal-code text-[10px] text-primary-fixed-dim/60">
          <span>PID: {pid}</span>
          <span className="h-3 w-px bg-outline-variant" />
          <span>SSH: ENABLED</span>
        </div>
      </div>

      <div className="terminal-glow flex-1 overflow-y-auto p-6 font-terminal-code text-terminal-code text-primary-fixed">
        {children}
      </div>

      <div className="flex justify-between border-t border-outline-variant/30 bg-surface-container-lowest/50 p-4">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 animate-pulse rounded-full bg-primary-fixed shadow-[0_0_5px_#02e600]" />
            <span className="font-label-caps text-[10px] uppercase tracking-widest text-primary-fixed">
              Network Stable
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="h-2 w-2 rounded-full border border-secondary-fixed-dim" />
            <span className="font-label-caps text-[10px] uppercase tracking-widest text-secondary-fixed-dim">
              Queue: Idle
            </span>
          </div>
        </div>
        <div className="font-label-caps text-[10px] tracking-widest text-outline">
          LATENCY: 14MS // BUF: 1024KB
        </div>
      </div>
    </div>
  );
}
```

- [ ] **Step 2: Wire it into `app/page.tsx` as a smoke check**

```tsx
import { TerminalWindow } from "@/components/TerminalWindow";

export default function Home() {
  return (
    <TerminalWindow title="zsh — node-v20.11.1" pid={1042}>
      <div>
        <span className="text-secondary-fixed">root@sys_node</span>
        :<span className="text-on-secondary-container">~</span>$ <span className="cursor-block" />
      </div>
    </TerminalWindow>
  );
}
```

- [ ] **Step 3: Verify**

```bash
pnpm tsc --noEmit
pnpm build
pnpm dev
```

At `http://localhost:3000`: centered glass-panel terminal window. Top: red/yellow/green dots and `zsh — node-v20.11.1`, right side `PID: 1042 | SSH: ENABLED`. Bottom: pulsing green dot + `Network Stable`, hollow cyan + `Queue: Idle`, right side `LATENCY: 14MS // BUF: 1024KB`. Body has the prompt and a blinking cursor.

- [ ] **Step 4: Commit**

```bash
git add components/TerminalWindow.tsx app/page.tsx
git commit -m "feat: add TerminalWindow glass-panel shell"
```

---

## Task 7: Build `FileListing` component and listing data

**Files:**
- Create: `content/listing.ts`
- Create: `components/FileListing.tsx`

The data file is the source of truth for the home directory's `ls -F` output. Components consume it via props.

- [ ] **Step 1: Create `content/listing.ts`**

```ts
export type ListingEntry =
  | { kind: "dir"; name: string; href: string }
  | { kind: "file"; name: string; href: string }
  | { kind: "config"; name: string; href: string };

export const HOME_LISTING: ListingEntry[] = [
  { kind: "dir", name: "personal_projects/", href: "/personal_projects" },
  { kind: "dir", name: "work_projects/", href: "/work_projects" },
  { kind: "dir", name: "leadership/", href: "/leadership" },
  { kind: "file", name: "README.md", href: "/readme" },
  { kind: "file", name: "about_me.txt", href: "/about" },
  { kind: "config", name: ".zshrc", href: "/zshrc" },
];

export const FOLDER_SLUGS = HOME_LISTING.filter((e) => e.kind === "dir").map(
  (e) => e.href.replace(/^\//, ""),
);
```

- [ ] **Step 2: Create `components/FileListing.tsx`**

```tsx
import Link from "next/link";
import type { ListingEntry } from "@/content/listing";

const KIND_STYLES: Record<ListingEntry["kind"], string> = {
  dir: "text-secondary-fixed-dim font-bold",
  file: "text-primary-fixed",
  config: "text-outline",
};

const KIND_ICON: Record<ListingEntry["kind"], string> = {
  dir: "▸",
  file: "·",
  config: "·",
};

export function FileListing({ entries }: { entries: ListingEntry[] }) {
  return (
    <div className="mt-2 grid max-w-2xl grid-cols-3 gap-4">
      {entries.map((entry) => (
        <Link
          key={entry.href}
          href={entry.href}
          className={`group flex cursor-pointer items-center gap-2 ${KIND_STYLES[entry.kind]}`}
        >
          <span aria-hidden="true">{KIND_ICON[entry.kind]}</span>
          <span className="underline-offset-4 decoration-current group-hover:underline">
            {entry.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
```

- [ ] **Step 3: Verify (no UI change yet — this only typechecks)**

```bash
pnpm tsc --noEmit
```

- [ ] **Step 4: Commit**

```bash
git add content/listing.ts components/FileListing.tsx
git commit -m "feat: add FileListing component and home directory data"
```

---

## Task 8: Build `FileReadout` component and content files

**Files:**
- Create: `content/about_me.txt`
- Create: `content/README.md`
- Create: `content/.zshrc`
- Create: `components/FileReadout.tsx`
- Modify: `package.json` (add `react-markdown`)

`react-markdown` keeps server-rendered markdown simple. Plaintext content is rendered inside `<pre>` to preserve whitespace.

- [ ] **Step 1: Add `react-markdown`**

```bash
pnpm add react-markdown
```

- [ ] **Step 2: Create `content/about_me.txt`**

```
[ABOUT_ME.TXT]

  Tobin Elavathil
  ──────────────
  Engineer. Builder of small, sharp things.

  Currently:
    > Working on side projects in the cracks of the day.
    > Documenting the build in plain text. (See: /readme)

  Background:
    > [PLACEHOLDER] Replace this paragraph with the real bio.
    > Two or three sentences about role, focus areas, and a
    > taste of what you care about technically.

  Reach me:
    > tobin.elavathil@gmail.com
    > github.com/<handle>
    > linkedin.com/in/<handle>

[END_OF_FILE]
```

- [ ] **Step 3: Create `content/README.md`**

````markdown
# README.md

This site is a terminal. It pretends to be one, anyway. Phase 1 is
all visuals; phase 2 will add a real CLI parser so you can navigate
by typing `ls`, `cat`, `cd`, and `clear` instead of clicking links.

## How to use

- Click the file or folder names in the home directory.
- Each "file" is a terminal readout — `cat` style.
- The dotfiles are real: `.zshrc` is what it looks like.

## Tech

Built with Next.js 15, Tailwind v4, and a love of monospaced fonts.
The Snow Crash background is generated; the design system is called
**Neural Protocol**. See `/zshrc` for the exact aliases I use.

## Phase 2 (not shipped yet)

- Keyboard input, command history, tab completion
- Glitch transitions between commands
- Sound design (CRT hum, key clicks)

> _Last build: phase 1 — visuals only._
````

- [ ] **Step 4: Create `content/.zshrc`**

```
# ~/.zshrc — terminal portfolio sample
# placeholder: replace with the real one when ready

# ─── Path ────────────────────────────────────────────────
export PATH="/usr/local/bin:/opt/homebrew/bin:$HOME/bin:$PATH"
export EDITOR="nvim"
export PAGER="less"

# ─── Shell ───────────────────────────────────────────────
setopt AUTO_CD
setopt HIST_IGNORE_DUPS
setopt SHARE_HISTORY
HISTSIZE=10000
SAVEHIST=10000

# ─── Aliases ─────────────────────────────────────────────
alias ll="ls -la"
alias gs="git status -sb"
alias gp="git push"
alias gco="git checkout"
alias k="kubectl"
alias dc="docker compose"

# ─── Prompt ──────────────────────────────────────────────
# Powerlevel10k handles this. See ~/.p10k.zsh.
[[ -f ~/.p10k.zsh ]] && source ~/.p10k.zsh

# ─── End ─────────────────────────────────────────────────
```

- [ ] **Step 5: Create `components/FileReadout.tsx`**

```tsx
import Link from "next/link";
import type { ReactNode } from "react";

interface FileReadoutProps {
  filename: string;
  children: ReactNode;
}

export function FileReadout({ filename, children }: FileReadoutProps) {
  return (
    <div className="space-y-4">
      <div>
        <span className="text-secondary-fixed">root@sys_node</span>
        :<span className="text-on-secondary-container">~</span>${" "}
        <span className="text-on-surface">cat {filename}</span>
      </div>

      <div className="border border-outline-variant/30 bg-surface-container-lowest/30 p-4 font-terminal-code text-terminal-code text-on-surface">
        {children}
      </div>

      <div>
        <span className="text-secondary-fixed">root@sys_node</span>
        :<span className="text-on-secondary-container">~</span>${" "}
        <Link href="/" className="text-primary-fixed-dim underline-offset-4 hover:underline">
          [← back]
        </Link>{" "}
        <span className="cursor-block" />
      </div>
    </div>
  );
}
```

- [ ] **Step 6: Verify**

```bash
pnpm tsc --noEmit
pnpm build
```

Both exit 0.

- [ ] **Step 7: Commit**

```bash
git add content/ components/FileReadout.tsx package.json pnpm-lock.yaml
git commit -m "feat: add FileReadout, content files, react-markdown"
```

---

## Task 9: Build the home page (`/`)

**Files:**
- Modify: `app/page.tsx`

Replace the smoke-test content with the real boot sequence + `ls -F` listing.

- [ ] **Step 1: Replace `app/page.tsx`**

```tsx
import { TerminalWindow } from "@/components/TerminalWindow";
import { FileListing } from "@/components/FileListing";
import { HOME_LISTING } from "@/content/listing";

const NEOFETCH = `   ____   __  __  ____   ____
  / ___| \\ \\/ / / ___| / ___|
  \\___ \\  \\  /  \\___ \\ \\___ \\
   ___) | /  /   ___) | ___) |
  |____/ /_/    |____/ |____/`;

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="text-secondary-fixed">root@sys_node</span>
      :<span className="text-on-secondary-container">~</span>${" "}
      <span className="text-on-surface">{children}</span>
    </>
  );
}

export default function Home() {
  return (
    <TerminalWindow title="zsh — node-v20.11.1" pid={1042}>
      <div className="space-y-6">
        <div>
          <Prompt>uptime</Prompt>
          <div className="text-outline">
            12:45:01 up 42 days, 18:22, 1 user, load average: 0.12, 0.08, 0.05
          </div>
        </div>

        <div>
          <Prompt>neofetch</Prompt>
          <div className="mt-2 flex gap-8">
            <pre className="text-[10px] leading-none text-primary-fixed-dim">{NEOFETCH}</pre>
            <div className="space-y-1 text-[12px]">
              <div>
                <span className="font-bold text-secondary-fixed-dim">OS</span>: SYS_OS v4.2.0 x86_64
              </div>
              <div>
                <span className="font-bold text-secondary-fixed-dim">KERNEL</span>: 6.5.0-31-generic
              </div>
              <div>
                <span className="font-bold text-secondary-fixed-dim">SHELL</span>: zsh 5.9
              </div>
              <div>
                <span className="font-bold text-secondary-fixed-dim">WM</span>: i3-gaps-glass
              </div>
            </div>
          </div>
        </div>

        <div>
          <Prompt>ls -F</Prompt>
          <FileListing entries={HOME_LISTING} />
        </div>

        <div>
          <span className="text-secondary-fixed">root@sys_node</span>
          :<span className="text-on-secondary-container">~</span>${" "}
          <span className="cursor-block" />
        </div>
      </div>
    </TerminalWindow>
  );
}
```

- [ ] **Step 2: Verify**

```bash
pnpm tsc --noEmit
pnpm build
pnpm dev
```

At `http://localhost:3000`: `uptime` line, `neofetch` ASCII art + system info, then `ls -F` with the 6 entries (3 folders cyan, 2 files matrix-green, 1 dotfile muted), then a blinking prompt. Hover entries → underline.

- [ ] **Step 3: Commit**

```bash
git add app/page.tsx
git commit -m "feat: home page with boot output, neofetch, and ls listing"
```

---

## Task 10: Build the three readout pages

**Files:**
- Create: `app/readme/page.tsx`
- Create: `app/about/page.tsx`
- Create: `app/zshrc/page.tsx`

Use Node's `fs` to read content files at build time. Server components, no client JS.

- [ ] **Step 1: Create `app/readme/page.tsx`**

```tsx
import { readFileSync } from "node:fs";
import { join } from "node:path";
import ReactMarkdown from "react-markdown";
import { TerminalWindow } from "@/components/TerminalWindow";
import { FileReadout } from "@/components/FileReadout";

const source = readFileSync(join(process.cwd(), "content/README.md"), "utf8");

export default function ReadmePage() {
  return (
    <TerminalWindow title="zsh — cat README.md" pid={1042}>
      <FileReadout filename="README.md">
        <div className="space-y-4 text-on-surface">
          <ReactMarkdown
            components={{
              h1: ({ children }) => (
                <h1 className="font-headline-md text-headline-md text-primary-fixed-dim">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-secondary-fixed-dim mt-4 font-bold uppercase tracking-widest">
                  {children}
                </h2>
              ),
              p: ({ children }) => <p>{children}</p>,
              ul: ({ children }) => <ul className="ml-4 list-disc space-y-1">{children}</ul>,
              li: ({ children }) => <li>{children}</li>,
              code: ({ children }) => (
                <code className="rounded bg-surface-container px-1 text-primary-fixed">
                  {children}
                </code>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-2 border-outline-variant pl-3 italic text-on-surface-variant">
                  {children}
                </blockquote>
              ),
            }}
          >
            {source}
          </ReactMarkdown>
        </div>
      </FileReadout>
    </TerminalWindow>
  );
}
```

- [ ] **Step 2: Create `app/about/page.tsx`**

```tsx
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { TerminalWindow } from "@/components/TerminalWindow";
import { FileReadout } from "@/components/FileReadout";

const source = readFileSync(join(process.cwd(), "content/about_me.txt"), "utf8");

export default function AboutPage() {
  return (
    <TerminalWindow title="zsh — cat about_me.txt" pid={1042}>
      <FileReadout filename="about_me.txt">
        <pre className="whitespace-pre-wrap font-terminal-code text-terminal-code text-on-surface">
          {source}
        </pre>
      </FileReadout>
    </TerminalWindow>
  );
}
```

- [ ] **Step 3: Create `app/zshrc/page.tsx`**

```tsx
import { readFileSync } from "node:fs";
import { join } from "node:path";
import { TerminalWindow } from "@/components/TerminalWindow";
import { FileReadout } from "@/components/FileReadout";

const source = readFileSync(join(process.cwd(), "content/.zshrc"), "utf8");

export default function ZshrcPage() {
  return (
    <TerminalWindow title="zsh — cat .zshrc" pid={1042}>
      <FileReadout filename=".zshrc">
        <pre className="whitespace-pre-wrap font-terminal-code text-terminal-code text-on-surface">
          {source}
        </pre>
      </FileReadout>
    </TerminalWindow>
  );
}
```

- [ ] **Step 4: Verify**

```bash
pnpm tsc --noEmit
pnpm build
pnpm dev
```

At `http://localhost:3000`: click `README.md` → renders `cat README.md` plus the markdown (headings styled, code chunks tinted), `[← back]` link returns to home. Same for `about_me.txt` and `.zshrc`. The dotfile route MUST work — verify the `.zshrc` content shows up unscathed.

- [ ] **Step 5: Commit**

```bash
git add app/readme/page.tsx app/about/page.tsx app/zshrc/page.tsx
git commit -m "feat: readme, about, and zshrc readout pages"
```

---

## Task 11: Build the `[folder]` stub route

**Files:**
- Create: `app/[folder]/page.tsx`

`generateStaticParams` enumerates the allowed folder slugs from `content/listing.ts`. Anything else 404s via `notFound()`.

- [ ] **Step 1: Create `app/[folder]/page.tsx`**

```tsx
import { notFound } from "next/navigation";
import { TerminalWindow } from "@/components/TerminalWindow";
import Link from "next/link";
import { FOLDER_SLUGS } from "@/content/listing";

export function generateStaticParams() {
  return FOLDER_SLUGS.map((folder) => ({ folder }));
}

export default async function FolderStub({
  params,
}: {
  params: Promise<{ folder: string }>;
}) {
  const { folder } = await params;
  if (!FOLDER_SLUGS.includes(folder)) {
    notFound();
  }

  return (
    <TerminalWindow title={`zsh — ls ${folder}/`} pid={1042}>
      <div className="space-y-4">
        <div>
          <span className="text-secondary-fixed">root@sys_node</span>
          :<span className="text-on-secondary-container">~</span>${" "}
          <span className="text-on-surface">ls {folder}/</span>
        </div>
        <div className="text-error">ls: {folder}/: directory not yet indexed</div>
        <div>
          <span className="text-secondary-fixed">root@sys_node</span>
          :<span className="text-on-secondary-container">~</span>${" "}
          <Link href="/" className="text-primary-fixed-dim underline-offset-4 hover:underline">
            [← back]
          </Link>{" "}
          <span className="cursor-block" />
        </div>
      </div>
    </TerminalWindow>
  );
}
```

- [ ] **Step 2: Verify**

```bash
pnpm tsc --noEmit
pnpm build
pnpm dev
```

At `http://localhost:3000`: click `personal_projects/` → renders the stub with the red "directory not yet indexed" line and a back link. Confirm `/leadership` and `/work_projects` work too. Visit `/garbage_slug` directly → Next.js 404 page.

- [ ] **Step 3: Commit**

```bash
git add 'app/[folder]/page.tsx'
git commit -m "feat: dynamic folder stub route with allowlisted slugs"
```

---

## Task 12: Final acceptance verification

**Files:** none (verification only)

- [ ] **Step 1: Type, lint, and build clean**

```bash
pnpm tsc --noEmit
pnpm lint
pnpm build
```

All three exit 0. Build output should show six routes: `/`, `/about`, `/readme`, `/zshrc`, `/[folder]` (with the three slugs prerendered), and Next's default 404.

- [ ] **Step 2: Manual visual smoke (acceptance criteria from spec §11)**

Run `pnpm dev` and verify in a browser:

| Check | Expected |
|---|---|
| Home `/` renders | Terminal window with boot lines + `ls -F` listing |
| Click `README.md` | Routes to `/readme`, shows markdown readout |
| Click `about_me.txt` | Routes to `/about`, shows plaintext bio |
| Click `.zshrc` | Routes to `/zshrc`, shows zshrc content |
| Click `personal_projects/` | Routes to `/personal_projects`, shows "not yet indexed" |
| `[← back]` everywhere | Returns to `/` |
| Background swap | Resize: <3:4 → mobile, ~1:1 → tablet, ≥5:4 → desktop |
| Effects | Scanlines visible, blinking cursor, glow on header text |
| Console clean | No errors or warnings in DevTools console |

- [ ] **Step 3: Verify stale files removed**

```bash
ls index.html 2>&1
# Expect: "ls: index.html: No such file or directory"

ls -la design/
# Expect: design/ folder still present with all original files
```

- [ ] **Step 4: Final commit only if any tweaks needed**

If Step 2 surfaced any visual issues, fix and commit. Otherwise no commit needed.

- [ ] **Step 5: Push the feature branch (NOT main) — confirm with user first**

This step is paused for explicit user confirmation. When confirmed:

```bash
git push -u origin feat/nextjs-rebuild
```

Vercel will likely create a **preview** deploy at a generated URL (something like `elavathil-com-git-feat-nextjs-rebuild-<team>.vercel.app`). The apex domain www.elavathil.com is unaffected because `main` is unchanged.

- [ ] **Step 6: Cutover to production — DO NOT perform; document only**

Production cutover is **out of scope for this plan**. When the user approves the visual phase, the cutover is:

1. Open a PR from `feat/nextjs-rebuild` → `main` (review the diff carefully — `index.html` removal is the visible behavior change).
2. Verify the Vercel preview at the PR URL looks correct.
3. Merge the PR. Vercel will then redeploy `main` as the Next.js app and serve it at www.elavathil.com.

Confirm with the user before opening the PR.

---

## Out of scope (per spec §10)

Do not introduce in this plan:
- CLI parser, command history, tab completion
- Test framework or unit/integration tests
- Sound design
- Real (non-placeholder) bio/project content
- Folder content beyond the stub
- Glitch transitions between routes
- Analytics

These are explicitly deferred to phase 2 or later.
