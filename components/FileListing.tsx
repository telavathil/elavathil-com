import Link from "next/link";
import type { ListingEntry } from "@/content/listing";

const KIND_STYLES: Record<ListingEntry["kind"], string> = {
  dir: "text-secondary-fixed-dim font-bold",
  file: "text-primary-fixed",
  config: "text-outline",
};

const KIND_ICON: Record<ListingEntry["kind"], string> = {
  dir: "▸",
  file: "·",
  config: "·",
};

export function FileListing({ entries }: { entries: ListingEntry[] }) {
  return (
    <div className="mt-2 grid max-w-2xl grid-cols-3 gap-4">
      {entries.map((entry) => (
        <Link
          key={entry.href}
          href={entry.href}
          className={`group flex cursor-pointer items-center gap-2 ${KIND_STYLES[entry.kind]}`}
        >
          <span aria-hidden="true">{KIND_ICON[entry.kind]}</span>
          <span className="underline-offset-4 decoration-current group-hover:underline">
            {entry.name}
          </span>
        </Link>
      ))}
    </div>
  );
}
