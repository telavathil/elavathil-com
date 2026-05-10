import { notFound } from "next/navigation";
import { TerminalWindow } from "@/components/TerminalWindow";
import Link from "next/link";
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
    <TerminalWindow title={`zsh — ls ${folder}/`} pid={1042}>
      <div className="space-y-4">
        <div>
          <span className="text-secondary-fixed">root@sys_node</span>
          :<span className="text-on-secondary-container">~</span>${" "}
          <span className="text-on-surface">ls {folder}/</span>
        </div>
        <div className="text-error">ls: {folder}/: directory not yet indexed</div>
        <div>
          <span className="text-secondary-fixed">root@sys_node</span>
          :<span className="text-on-secondary-container">~</span>${" "}
          <Link href="/" className="text-primary-fixed-dim underline-offset-4 hover:underline">
            [← back]
          </Link>{" "}
          <span className="cursor-block" />
        </div>
      </div>
    </TerminalWindow>
  );
}
