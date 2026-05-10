# README.md

This site is a terminal. It pretends to be one, anyway. Phase 1 is
all visuals; phase 2 will add a real CLI parser so you can navigate
by typing `ls`, `cat`, `cd`, and `clear` instead of clicking links.

## How to use

- Click the file or folder names in the home directory.
- Each "file" is a terminal readout — `cat` style.
- The dotfiles are real: `.zshrc` is what it looks like.

## Tech

Built with Next.js 16, Tailwind v4, and a love of monospaced fonts.
The Snow Crash background is generated; the design system is called
**Neural Protocol**. See `/zshrc` for the exact aliases I use.

## Phase 2 (not shipped yet)

- Keyboard input, command history, tab completion
- Glitch transitions between commands
- Sound design (CRT hum, key clicks)

> _Last build: phase 1 — visuals only._
