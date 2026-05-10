import { notFound } from "next/navigation";
import Link from "next/link";
import { TerminalWindow } from "@/components/TerminalWindow";
import { StarshipPrompt } from "@/components/StarshipPrompt";
import { FOLDER_SLUGS } from "@/content/listing";

export function generateStaticParams() {
  return FOLDER_SLUGS.map((folder) => ({ folder }));
}

export default async function FolderStub({
  params,
}: {
  params: Promise<{ folder: string }>;
}) {
  const { folder } = await params;
  if (!FOLDER_SLUGS.includes(folder)) {
    notFound();
  }

  return (
    <TerminalWindow title={`zsh — ls ${folder}/`}>
      <div className="space-y-4">
        <StarshipPrompt cmd={`ls ${folder}/`} />
        <div className="text-error">
          ls: {folder}/: directory not yet indexed
        </div>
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
