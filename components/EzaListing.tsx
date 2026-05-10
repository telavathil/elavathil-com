import Link from "next/link";
import type { ListingEntry, ListingKind } from "@/content/listing";

const NAME_STYLES: Record<ListingKind, string> = {
  dir: "text-secondary-fixed font-bold",
  file: "text-on-surface",
  config: "text-on-surface-variant",
};

const PERMS_TYPE_STYLE: Record<ListingKind, string> = {
  dir: "text-secondary-fixed-dim",
  file: "text-on-surface-variant",
  config: "text-on-surface-variant",
};

const SIZE_STYLE = "text-primary-fixed-dim";
const OWNER_STYLE = "font-bold text-tertiary-fixed-dim";
const DATE_STYLE = "text-on-surface-variant";
const PERMS_REST_STYLE = "text-on-surface-variant/80";

export function EzaListing({ entries }: { entries: ListingEntry[] }) {
  return (
    <div className="font-terminal-code text-terminal-code">
      <table className="border-separate border-spacing-x-3 border-spacing-y-0">
        <tbody>
          {entries.map((entry) => (
            <tr key={entry.href} className="leading-relaxed">
              <td className="whitespace-pre">
                <span className={PERMS_TYPE_STYLE[entry.kind]}>
                  {entry.perms[0]}
                </span>
                <span className={PERMS_REST_STYLE}>{entry.perms.slice(1)}</span>
              </td>
              <td className={`whitespace-pre text-right ${SIZE_STYLE}`}>
                {entry.size}
              </td>
              <td className={`whitespace-pre ${OWNER_STYLE}`}>{entry.owner}</td>
              <td className={`whitespace-pre ${DATE_STYLE}`}>{entry.date}</td>
              <td>
                <Link
                  href={entry.href}
                  className={`${NAME_STYLES[entry.kind]} underline-offset-4 hover:underline`}
                >
                  {entry.name}
                  {entry.kind === "dir" ? "/" : ""}
                </Link>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
