interface BatReadoutProps {
  path: string;
  content: string;
}

export function BatReadout({ path, content }: BatReadoutProps) {
  const lines = content.replace(/\n$/, "").split("\n");
  const gutterWidth = String(lines.length).length;

  return (
    <div className="overflow-hidden rounded border border-outline-variant/40 font-terminal-code text-terminal-code">
      <div className="border-b border-outline-variant/40 bg-surface-container-lowest/40 px-4 py-2 text-on-surface-variant">
        File: <span className="text-secondary-fixed">{path}</span>
      </div>
      <div className="bg-surface-container-lowest/20 py-2">
        {lines.map((line, i) => {
          const lineNo = String(i + 1).padStart(gutterWidth, " ");
          return (
            <div key={i} className="flex">
              <span className="select-none whitespace-pre px-3 text-right text-outline-variant/70">
                {lineNo}
              </span>
              <span className="select-none px-2 text-outline-variant/40">│</span>
              <pre className="whitespace-pre-wrap break-words text-on-surface">
                {line || " "}
              </pre>
            </div>
          );
        })}
      </div>
    </div>
  );
}
