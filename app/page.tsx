import { TerminalWindow } from "@/components/TerminalWindow";

export default function Home() {
  return (
    <TerminalWindow title="zsh — node-v20.11.1" pid={1042}>
      <div>
        <span className="text-secondary-fixed">root@sys_node</span>
        :<span className="text-on-secondary-container">~</span>$ <span className="cursor-block" />
      </div>
    </TerminalWindow>
  );
}
