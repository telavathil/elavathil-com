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
