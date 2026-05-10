export default function Home() {
  return (
    <main className="p-terminal-padding">
      <h1 className="font-display-lg text-display-lg text-primary-fixed-dim terminal-glow">
        SYS_OS
      </h1>
      <p className="font-label-caps text-label-caps text-secondary-fixed-dim">
        TOKEN SMOKE TEST
      </p>
      <div className="glass-panel p-gutter mt-gutter border border-primary-fixed-dim/30">
        <span className="text-primary-fixed">root@sys_node</span>
        :<span className="text-on-secondary-container">~</span>${" "}
        <span className="cursor-block" />
      </div>
    </main>
  );
}
