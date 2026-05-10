interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

const FOOTER_LINKS: FooterLink[] = [
  { label: "GITHUB", href: "https://github.com/telavathil", external: true },
  { label: "LINKEDIN", href: "https://linkedin.com/in/telavathil", external: true },
  { label: "RESUME.PDF", href: "/resume.pdf", external: true },
];

export function Footer() {
  return (
    <footer className="fixed bottom-0 left-0 z-50 flex h-8 w-full items-center justify-between border-t border-outline-variant/30 bg-surface-container-lowest/90 px-terminal-padding py-1 backdrop-blur-md">
      <div className="font-label-caps text-label-caps tracking-widest text-on-tertiary-container">
        TOBIN_ELAVATHIL.SYSTEM
      </div>
      <div className="flex items-center gap-8">
        {FOOTER_LINKS.map(({ label, href, external }) => (
          <a
            key={label}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="font-terminal-code text-terminal-code uppercase text-outline-variant transition-all hover:text-secondary"
          >
            {label}
          </a>
        ))}
      </div>
    </footer>
  );
}
