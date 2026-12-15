import { Check, CircleAlert } from "lucide-react";

const clients = ["Claude Code", "Cursor", "Codex", "Gemini", "GitHub Copilot"];
const boundaries = [
  "AI agents and MCP servers",
  "Leaked keys",
  "Agent workflows",
];

const DiscoveryMarquee = () => (
  <section className="relative border-y border-border bg-card/40 py-10 px-6">
    <div className="max-w-7xl mx-auto grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:items-center">
      <div>
        <p className="section-kicker">Discovery</p>
        <h2 className="text-2xl md:text-3xl font-semibold tracking-[-0.03em]">What have you connected?</h2>
        <p className="mt-3 text-sm leading-relaxed text-muted-foreground max-w-lg">
          MCP servers let AI assistants use tools and services. Boppi checks your repos for these connections and shows what each assistant could reach.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-3 text-sm">
        <div className="border border-border bg-background p-4">
          <div className="flex items-center gap-2 text-foreground font-semibold mb-3">
            <Check className="w-4 h-4 text-success" /> Works with
          </div>
          <div className="flex flex-wrap gap-2">
            {clients.map((client) => <span key={client} className="coverage-chip">{client}</span>)}
          </div>
        </div>
        <div className="border border-border bg-background p-4">
          <div className="flex items-center gap-2 text-foreground font-semibold mb-3">
            <CircleAlert className="w-4 h-4 text-warning" /> What it checks
          </div>
          <p className="text-muted-foreground leading-relaxed">Look for exposed keys, broad permissions, and agent workflows that can change your code.</p>
        </div>
      </div>
    </div>
    <div className="max-w-7xl mx-auto mt-6 flex flex-wrap gap-x-6 gap-y-2 text-xs text-muted-foreground border-t border-border pt-5">
      {boundaries.map((boundary) => <span key={boundary} className="coverage-chip">{boundary}</span>)}
    </div>
  </section>
);

export default DiscoveryMarquee;
