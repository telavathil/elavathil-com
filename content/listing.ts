export type ListingEntry =
  | { kind: "dir"; name: string; href: string }
  | { kind: "file"; name: string; href: string }
  | { kind: "config"; name: string; href: string };

export const HOME_LISTING: ListingEntry[] = [
  { kind: "dir", name: "personal_projects/", href: "/personal_projects" },
  { kind: "dir", name: "work_projects/", href: "/work_projects" },
  { kind: "dir", name: "leadership/", href: "/leadership" },
  { kind: "file", name: "README.md", href: "/readme" },
  { kind: "file", name: "about_me.txt", href: "/about" },
  { kind: "config", name: ".zshrc", href: "/zshrc" },
];

export const FOLDER_SLUGS = HOME_LISTING.filter((e) => e.kind === "dir").map(
  (e) => e.href.replace(/^\//, ""),
);
