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
