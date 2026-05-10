import { readFileSync } from "node:fs";
import { join } from "node:path";
import ReactMarkdown from "react-markdown";
import { TerminalWindow } from "@/components/TerminalWindow";
import { FileReadout } from "@/components/FileReadout";

const source = readFileSync(join(process.cwd(), "content/README.md"), "utf8");

export default function ReadmePage() {
  return (
    <TerminalWindow title="zsh — cat README.md" pid={1042}>
      <FileReadout filename="README.md">
        <div className="space-y-4 text-on-surface">
          <ReactMarkdown
            components={{
              h1: ({ children }) => (
                <h1 className="font-headline-md text-headline-md text-primary-fixed-dim">
                  {children}
                </h1>
              ),
              h2: ({ children }) => (
                <h2 className="text-secondary-fixed-dim mt-4 font-bold uppercase tracking-widest">
                  {children}
                </h2>
              ),
              p: ({ children }) => <p>{children}</p>,
              ul: ({ children }) => <ul className="ml-4 list-disc space-y-1">{children}</ul>,
              li: ({ children }) => <li>{children}</li>,
              code: ({ children }) => (
                <code className="rounded bg-surface-container px-1 text-primary-fixed">
                  {children}
                </code>
              ),
              blockquote: ({ children }) => (
                <blockquote className="border-l-2 border-outline-variant pl-3 italic text-on-surface-variant">
                  {children}
                </blockquote>
              ),
            }}
          >
            {source}
          </ReactMarkdown>
        </div>
      </FileReadout>
    </TerminalWindow>
  );
}
