import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { TerminalWindow } from "@/components/TerminalWindow";
import { StarshipPrompt } from "@/components/StarshipPrompt";
import { BatReadout } from "@/components/BatReadout";

const source = readFileSync(join(process.cwd(), "content/.zshrc"), "utf8");

export default function ZshrcPage() {
  return (
    <TerminalWindow title="zsh — bat .zshrc">
      <div className="space-y-4">
        <StarshipPrompt cmd="bat .zshrc" />
        <BatReadout path="~/.zshrc" content={source} />
        <StarshipPrompt
          cmd={
            <Link href="/" className="text-primary-fixed-dim underline-offset-4 hover:underline">
              cd ~
            </Link>
          }
          cursor
        />
      </div>
    </TerminalWindow>
  );
}
