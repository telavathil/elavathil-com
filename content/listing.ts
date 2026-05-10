export type ListingKind = "dir" | "file" | "config";

export interface ListingEntry {
  kind: ListingKind;
  name: string;
  href: string;
  perms: string;
  size: string;
  owner: string;
  date: string;
}

export const HOME_LISTING: ListingEntry[] = [
  {
    kind: "dir",
    name: "personal_projects",
    href: "/personal_projects",
    perms: "drwxr-xr-x",
    size: "-",
    owner: "tobinelavathil",
    date: "15 Oct  2024",
  },
  {
    kind: "dir",
    name: "work_projects",
    href: "/work_projects",
    perms: "drwxr-xr-x",
    size: "-",
    owner: "tobinelavathil",
    date: "12 Aug  2024",
  },
  {
    kind: "dir",
    name: "leadership",
    href: "/leadership",
    perms: "drwxr-xr-x",
    size: "-",
    owner: "tobinelavathil",
    date: " 8 May 23:35",
  },
  {
    kind: "file",
    name: "README.md",
    href: "/readme",
    perms: ".rw-r--r--",
    size: "806",
    owner: "tobinelavathil",
    date: " 9 Aug  2024",
  },
  {
    kind: "file",
    name: "about_me.txt",
    href: "/about",
    perms: ".rw-r--r--",
    size: "554",
    owner: "tobinelavathil",
    date: " 3 Oct  2024",
  },
  {
    kind: "config",
    name: ".zshrc",
    href: "/zshrc",
    perms: ".rw-r--r--",
    size: "1.3k",
    owner: "tobinelavathil",
    date: "19 Feb 21:50",
  },
];

export const FOLDER_SLUGS = HOME_LISTING.filter((e) => e.kind === "dir").map(
  (e) => e.href.replace(/^\//, ""),
);
