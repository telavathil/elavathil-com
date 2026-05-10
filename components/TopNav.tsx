interface TopNavProps {
  dir: string;
}

export function TopNav({ dir }: TopNavProps) {
  return (
    <nav className="fixed top-0 left-0 z-50 flex h-12 w-full items-center justify-between border-b border-outline-variant bg-surface/80 px-terminal-padding py-2 shadow-[0_0_15px_rgba(2,230,0,0.15)] backdrop-blur-xl">
      <span className="font-terminal-code text-terminal-code text-primary-fixed-dim">
        [DIR: {dir}]
      </span>
      <div className="rounded-sm border border-outline-variant bg-surface-container px-3 py-0.5 font-terminal-code text-terminal-code text-primary-fixed-dim">
        [ × _ □ ]
      </div>
    </nav>
  );
}
