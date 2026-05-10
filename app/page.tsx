import { TerminalWindow } from "@/components/TerminalWindow";
import { StarshipPrompt } from "@/components/StarshipPrompt";
import { EzaListing } from "@/components/EzaListing";
import { HOME_LISTING } from "@/content/listing";

export default function Home() {
  return (
    <TerminalWindow title="zsh — ls -la">
      <div className="space-y-4">
        <StarshipPrompt cmd="ls -la" />
        <EzaListing entries={HOME_LISTING} />
        <StarshipPrompt cursor />
      </div>
    </TerminalWindow>
  );
}
