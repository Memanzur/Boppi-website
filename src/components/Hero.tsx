import { ArrowRight, FileSearch, GitBranch, LockKeyhole } from "lucide-react";
import { LINKS } from "@/lib/links";

const proofs = [
  { icon: LockKeyhole, text: "Runs in your browser. Nothing to install." },
  { icon: FileSearch, text: "Simplify explains each risk in plain words." },
  { icon: GitBranch, text: "Preview and approve fixes before you merge." },
];

const Hero = () => {
  return (
    <section className="relative px-6 pt-20 pb-24 md:pt-28 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-14 lg:gap-20 items-center">
        <div>
          <h1 className="mb-7 text-4xl md:text-6xl lg:text-[4rem] font-semibold tracking-[-0.055em] leading-[1.04] [text-wrap:balance]">
            <span className="sr-only">Boppi. </span>AI coding security for teams without a security team.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl">
            Connect GitHub. In seconds, see AI tools, MCP servers, leaked keys, and risky agent workflows across all your repos in one view, ranked by what to fix first.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4 mb-8">
            <a
              href={LINKS.beta}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-primary text-primary-foreground text-base font-semibold hover:bg-primary/90 transition-colors"
            >
              Join the beta
              <ArrowRight className="w-4 h-4" />
            </a>
          </div>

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
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 md:p-9 space-y-5">
          <p className="section-kicker">Example finding · Seen in repo, not live</p>
          <h2 className="text-2xl font-semibold">This agent can write to your repo</h2>
          <p className="font-mono text-sm text-secondary break-all">.github/workflows/review.yml</p>
          <p className="border-t border-border pt-5 font-semibold text-primary">Simplify</p>
          <p>The agent only needs to read code to summarize a change. Its settings also let it edit files. That permission alone doesn’t tell us whether it ever made an edit.</p>
          <div className="rounded-lg bg-background p-4 font-mono text-sm">
            <p className="font-sans text-muted-foreground mb-2">Fix preview</p>
            <p className="text-red-300">- contents: write</p>
            <p className="text-green-300">+ contents: read</p>
          </div>
        </div>
      </div>

    </section>
  );
};

export default Hero;
