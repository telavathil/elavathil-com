import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { TerminalWindow } from "@/components/TerminalWindow";
import { StarshipPrompt } from "@/components/StarshipPrompt";
import { BatReadout } from "@/components/BatReadout";

const source = readFileSync(join(process.cwd(), "content/README.md"), "utf8");

export default function ReadmePage() {
  return (
    <TerminalWindow title="zsh — bat README.md">
      <div className="space-y-4">
        <StarshipPrompt cmd="bat README.md" />
        <BatReadout path="~/portfolio/README.md" content={source} />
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
