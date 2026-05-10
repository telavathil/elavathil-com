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
