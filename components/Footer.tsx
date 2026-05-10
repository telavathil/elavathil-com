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
