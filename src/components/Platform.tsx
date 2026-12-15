import { KeyRound, Network, RefreshCw, Users } from "lucide-react";
import { Card } from "@/components/ui/card";

const capabilities = [
  {
    icon: KeyRound,
    title: "You choose what to share",
    description: "You decide what gets sent to your team workspace, and you can withdraw or erase it at any time.",
  },
  {
    icon: Network,
    title: "Everything in one place",
    description: "See the team's AI connections, findings, and access in one dashboard, with how recent each scan is.",
  },
  {
    icon: RefreshCw,
    title: "Request, approve, verify",
    description: "Teammates request changes, admins approve them, and Boppi confirms each fix took effect. Roll back with one click.",
  },
  {
    icon: Users,
    title: "Built for the whole organization",
    description: "Organizations, roles, approval policies, single sign-on, and a full audit trail of who changed what and when.",
  },
];

const Platform = () => (
  <section id="platform" className="py-16 px-6 relative bg-card/30">
    <div className="max-w-6xl mx-auto">
      <div className="text-center mb-7">
        <p className="section-kicker">For teams and enterprises</p>
        <h3 className="text-3xl font-semibold tracking-[-0.03em]">Shared visibility. Accountable decisions.</h3>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">
        {capabilities.map((c) => {
          const Icon = c.icon;
          return (
            <Card key={c.title} className="p-6 bg-card/50 backdrop-blur-sm border-secondary/15 hover:border-secondary/40 transition-colors">
              <div className="flex items-start gap-4">
                <div className="shrink-0 p-3 rounded-xl bg-secondary/15">
                  <Icon className="w-5 h-5 text-secondary" />
                </div>
                <div>
                  <h3 className="font-semibold mb-1">{c.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{c.description}</p>
                </div>
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  </section>
);

export default Platform;
