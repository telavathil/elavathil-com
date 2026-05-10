import { readFileSync } from "node:fs";
import { join } from "node:path";
import Link from "next/link";
import { TerminalWindow } from "@/components/TerminalWindow";
import { StarshipPrompt } from "@/components/StarshipPrompt";
import { BatReadout } from "@/components/BatReadout";

const source = readFileSync(join(process.cwd(), "content/about_me.txt"), "utf8");

export default function AboutPage() {
  return (
    <TerminalWindow title="zsh — bat about_me.txt">
      <div className="space-y-4">
        <StarshipPrompt cmd="bat about_me.txt" />
        <BatReadout path="~/portfolio/about_me.txt" content={source} />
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
