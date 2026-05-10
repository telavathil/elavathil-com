import type { ReactNode } from "react";

interface StarshipPromptProps {
  path?: string;
  awsProfile?: string;
  region?: string;
  duration?: string;
  cmd?: ReactNode;
  cursor?: boolean;
}

export function StarshipPrompt({
  path = "~/portfolio",
  awsProfile = "personal",
  region = "us-east-1",
  duration,
  cmd,
  cursor = false,
}: StarshipPromptProps) {
  return (
    <div className="font-terminal-code text-terminal-code">
      <span className="font-bold text-secondary-fixed">{path}</span>
      <span className="text-on-surface-variant"> on </span>
      <span className="text-tertiary-fixed-dim">Ⓐ {awsProfile}</span>
      <span className="text-on-surface-variant/70"> ({region})</span>
      {duration ? (
        <>
          <span className="text-on-surface-variant"> took </span>
          <span className="text-tertiary-fixed">{duration}</span>
        </>
      ) : null}
      <span className="text-primary-fixed"> ❯ </span>
      {cmd ? <span className="text-on-surface">{cmd}</span> : null}
      {cursor ? <span className="cursor-block ml-1" /> : null}
    </div>
  );
}
