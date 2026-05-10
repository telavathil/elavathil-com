import { TerminalWindow } from "@/components/TerminalWindow";
import { FileListing } from "@/components/FileListing";
import { HOME_LISTING } from "@/content/listing";

const NEOFETCH = `   ____   __  __  ____   ____
  / ___| \\ \\/ / / ___| / ___|
  \\___ \\  \\  /  \\___ \\ \\___ \\
   ___) | /  /   ___) | ___) |
  |____/ /_/    |____/ |____/`;

function Prompt({ children }: { children: React.ReactNode }) {
  return (
    <>
      <span className="text-secondary-fixed">root@sys_node</span>
      :<span className="text-on-secondary-container">~</span>${" "}
      <span className="text-on-surface">{children}</span>
    </>
  );
}

export default function Home() {
  return (
    <TerminalWindow title="zsh — node-v20.11.1" pid={1042}>
      <div className="space-y-6">
        <div>
          <Prompt>uptime</Prompt>
          <div className="text-outline">
            12:45:01 up 42 days, 18:22, 1 user, load average: 0.12, 0.08, 0.05
          </div>
        </div>

        <div>
          <Prompt>neofetch</Prompt>
          <div className="mt-2 flex gap-8">
            <pre className="text-[10px] leading-none text-primary-fixed-dim">{NEOFETCH}</pre>
            <div className="space-y-1 text-[12px]">
              <div>
                <span className="font-bold text-secondary-fixed-dim">OS</span>: SYS_OS v4.2.0 x86_64
              </div>
              <div>
                <span className="font-bold text-secondary-fixed-dim">KERNEL</span>: 6.5.0-31-generic
              </div>
              <div>
                <span className="font-bold text-secondary-fixed-dim">SHELL</span>: zsh 5.9
              </div>
              <div>
                <span className="font-bold text-secondary-fixed-dim">WM</span>: i3-gaps-glass
              </div>
            </div>
          </div>
        </div>

        <div>
          <Prompt>ls -F</Prompt>
          <FileListing entries={HOME_LISTING} />
        </div>

        <div>
          <span className="text-secondary-fixed">root@sys_node</span>
          :<span className="text-on-secondary-container">~</span>${" "}
          <span className="cursor-block" />
        </div>
      </div>
    </TerminalWindow>
  );
}
