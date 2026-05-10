import { readFileSync } from "node:fs";
import { join } from "node:path";
import { TerminalWindow } from "@/components/TerminalWindow";
import { FileReadout } from "@/components/FileReadout";

const source = readFileSync(join(process.cwd(), "content/about_me.txt"), "utf8");

export default function AboutPage() {
  return (
    <TerminalWindow title="zsh — cat about_me.txt" pid={1042}>
      <FileReadout filename="about_me.txt">
        <pre className="whitespace-pre-wrap font-terminal-code text-terminal-code text-on-surface">
          {source}
        </pre>
      </FileReadout>
    </TerminalWindow>
  );
}
