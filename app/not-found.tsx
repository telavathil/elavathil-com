"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { TerminalWindow } from "@/components/TerminalWindow";

export default function NotFound() {
  const pathname = usePathname();

  return (
    <TerminalWindow title={`zsh — cd ${pathname}`} pid={1042}>
      <div className="space-y-4">
        <div>
          <span className="text-secondary-fixed">root@sys_node</span>
          :<span className="text-on-secondary-container">~</span>${" "}
          <span className="text-on-surface">cd {pathname}</span>
        </div>
        <div className="text-error">
          cd: {pathname}: no such file or directory
        </div>
        <div className="text-on-surface-variant/70">
          ENOENT 0x404 — path not in filesystem
        </div>
        <div>
          <span className="text-secondary-fixed">root@sys_node</span>
          :<span className="text-on-secondary-container">~</span>${" "}
          <Link
            href="/"
            className="text-primary-fixed-dim underline-offset-4 hover:underline"
          >
            [← back]
          </Link>{" "}
          <span className="cursor-block" />
        </div>
      </div>
    </TerminalWindow>
  );
}
