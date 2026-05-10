import { readFileSync } from "node:fs";
import { join } from "node:path";
import { TerminalWindow } from "@/components/TerminalWindow";
import { FileReadout } from "@/components/FileReadout";

const source = readFileSync(join(process.cwd(), "content/.zshrc"), "utf8");

export default function ZshrcPage() {
  return (
    <TerminalWindow title="zsh — cat .zshrc" pid={1042}>
      <FileReadout filename=".zshrc">
        <pre className="whitespace-pre-wrap font-terminal-code text-terminal-code text-on-surface">
          {source}
        </pre>
      </FileReadout>
    </TerminalWindow>
  );
}
