import { Route, Wrench, FileSearch, KeyRound, Activity, ListTree } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const features = [
  {
    icon: ListTree,
    title: "AI coding tools",
    description:
      "See which repos have settings for each assistant. Start with the tools your team uses most.",
    category: "Inventory",
  },
  {
    icon: Route,
    title: "MCP servers",
    description:
      "An assistant that can read private files and send data to another service could share more than you intended.",
    category: "Connections",
  },
  {
    icon: Wrench,
    title: "Agent workflows",
    description:
      "A review agent may only need to read your code. Check whether its workflow also lets it change files.",
    category: "Permissions",
  },
  {
    icon: KeyRound,
    title: "Leaked keys",
    description:
      "If you find a key in a repo, revoke or rotate it with the provider. Removing it from code alone leaves it usable.",
    category: "Secrets",
  },
  {
    icon: Activity,
    title: "New risks in a PR",
    description:
      "See when a pull request adds a tool, server, or key while you still have time to ask why.",
    category: "Review",
  },
  {
    icon: FileSearch,
    title: "Possible access",
    description:
      "A setting shows what an agent could reach. It doesn’t prove the agent used that access.",
    category: "Evidence",
  },
];

const Features = () => {
  const headerRef = useScrollReveal<HTMLDivElement>();
  return (
    <section id="features" className="py-16 px-6 relative">
      <div className="max-w-7xl mx-auto">
        <div ref={headerRef} className="reveal text-center mb-12 space-y-4">
          <p className="section-kicker">What Boppi does</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.04em]">What should you check first?</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Boppi ranks findings across repos so you can start with the risks that matter most.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <Card
                key={feature.title}
                className="relative overflow-hidden p-6 bg-card border-border hover:border-primary/50 transition-colors duration-200 group"
              >
                <div className="inline-flex p-3 rounded-2xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20 group-hover:glow-secondary transition-all mb-4">
                  <Icon className="w-5 h-5 text-primary" />
                </div>

                <h3 className="text-xl font-semibold mb-2">{feature.title}</h3>
                <p className="text-muted-foreground leading-relaxed">{feature.description}</p>

                <div className="mt-4 pt-4 border-t border-border/50">
                  <span className="text-xs text-muted-foreground uppercase tracking-wider">
                    {feature.category}
                  </span>
                </div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Features;
