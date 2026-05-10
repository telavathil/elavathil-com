"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TerminalWindow } from "@/components/TerminalWindow";
import { StarshipPrompt } from "@/components/StarshipPrompt";

export default function NotFound() {
  const pathname = usePathname();

  return (
    <TerminalWindow title={`zsh — cd ${pathname}`}>
      <div className="space-y-4">
        <StarshipPrompt cmd={`cd ${pathname}`} />
        <div className="text-error">
          cd: {pathname}: no such file or directory
        </div>
        <div className="text-on-surface-variant/70">
          ENOENT 0x404 — path not in filesystem
        </div>
        <StarshipPrompt
          cmd={
            <Link href="/" className="text-primary-fixed-dim underline-offset-4 hover:underline">
              cd ~
            </Link>
          }
          cursor
        />
      </div>
    </TerminalWindow>
  );
}
