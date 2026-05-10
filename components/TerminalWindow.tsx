import type { ReactNode } from "react";

interface TerminalWindowProps {
  title: string;
  children: ReactNode;
}

export function TerminalWindow({ title, children }: TerminalWindowProps) {
  return (
    <div className="glass-panel crt-bloom neon-border-pulse flex h-[80%] w-[95%] max-w-[1100px] flex-col overflow-hidden rounded-lg border border-primary-fixed-dim/30">
      <div className="flex items-center gap-4 border-b border-outline-variant bg-surface-container-highest/40 px-terminal-padding py-2">
        <div className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full border border-error bg-error/80" />
          <span className="h-2.5 w-2.5 rounded-full border border-tertiary-fixed bg-tertiary-fixed-dim/80" />
          <span className="h-2.5 w-2.5 rounded-full border border-primary-fixed bg-primary-fixed-dim/80" />
        </div>
        <span className="font-label-caps text-[11px] uppercase tracking-widest text-on-surface-variant/70">
          {title}
        </span>
      </div>
      <div className="terminal-glow flex-1 overflow-y-auto p-6 font-terminal-code text-terminal-code text-primary-fixed">
        {children}
      </div>
    </div>
  );
}
