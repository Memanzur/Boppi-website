import { useState } from "react";
import { Check, Copy, ArrowRight, FileSearch, GitBranch, LockKeyhole } from "lucide-react";
import ScanTerminal from "@/components/ScanTerminal";
import { LINKS, SCAN_COMMAND, SCAN_VERSION } from "@/lib/links";

const CopyCommand = () => {
  const [copied, setCopied] = useState(false);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(SCAN_COMMAND);
      setCopied(true);
      setTimeout(() => setCopied(false), 1600);
    } catch {
      setCopied(false);
    }
  };

  return (
    <button
      type="button"
      onClick={copy}
      className="group inline-flex items-center gap-3 pl-5 pr-3 py-3.5 rounded-xl bg-card/80 backdrop-blur-sm border border-primary/30 hover:border-primary/60 glow-primary transition-colors font-mono text-base md:text-lg"
    >
      <span className="text-muted-foreground select-none">$</span>
      <span className="text-foreground">{SCAN_COMMAND}</span>
      <span className="ml-1 p-1.5 rounded-lg bg-primary/10 text-primary group-hover:bg-primary/20 transition-colors">
        {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
      </span>
      <span className="sr-only">{copied ? ", copied to the clipboard" : ", copy to the clipboard"}</span>
    </button>
  );
};

const proofs = [
  { icon: LockKeyhole, text: "Cloud control plane. No account needed to start." },
  { icon: FileSearch, text: "Every finding shows its evidence." },
  { icon: GitBranch, text: "Open source. Nothing changes without your OK." },
];

const Hero = () => {
  return (
    <section className="relative px-6 pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-14 lg:gap-20 items-center">
        <div>
          <h1 className="mb-7">
            <span className="flex items-center gap-2 text-xs font-semibold text-primary tracking-[0.18em] uppercase mb-6">
              <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
              Boppi · AI security & access control
            </span>
            <span className="block text-4xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.055em] leading-[0.98] [text-wrap:balance]">
              Know what your AI can access. Stay in control.
            </span>
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl">
            Boppi is a cloud security control plane for AI coding-assistant access. It shows
            which AI tools a team uses, including Claude, Cursor, and MCP servers, what each
            one can reach, and where the risks are.
          </p>

          <p className="text-sm text-muted-foreground leading-relaxed mb-6 max-w-xl">
            Sign up to test the app, or start with the free scanner. One command, no account, results in seconds.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 mb-8">
            <a
              href={LINKS.signup}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-primary text-primary-foreground text-base font-semibold hover:bg-primary/90 transition-colors"
            >
              Sign up to test
              <ArrowRight className="w-4 h-4" />
            </a>
            <CopyCommand />
            <a
              href="/checkup"
              className="inline-flex items-center gap-2 text-sm font-semibold text-foreground/80 hover:text-primary transition-colors"
            >
              Start a free checkup <ArrowRight className="w-4 h-4" />
            </a>
          </div>

          <p className="mb-6 text-xs text-muted-foreground leading-relaxed">
            Free scanner {SCAN_VERSION} · Works with Claude Desktop, Claude Code, and Cursor ·
            Needs Node.js 18+ · macOS (Windows and Linux are experimental)
          </p>

          <ul className="space-y-2.5">
            {proofs.map((p) => {
              const Icon = p.icon;
              return (
                <li key={p.text} className="flex items-center gap-3 text-sm text-muted-foreground">
                  <span className="shrink-0 w-7 h-7 rounded-lg bg-card/70 border border-border/60 flex items-center justify-center">
                    <Icon className="w-3.5 h-3.5 text-accent" />
                  </span>
                  {p.text}
                </li>
              );
            })}
          </ul>
          <a
            href={LINKS.extension}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex mt-5 text-sm font-semibold text-primary hover:underline"
          >
            Get the Chrome extension
          </a>
        </div>

        <div className="min-w-0">
          <ScanTerminal />
          <p className="mt-4 text-xs text-muted-foreground text-center leading-relaxed">
            Sample scan output. This animation uses example data.
          </p>
        </div>
      </div>

    </section>
  );
};

export default Hero;
