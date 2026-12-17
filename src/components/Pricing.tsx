import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
import { LINKS } from "@/lib/links";

const betaFeatures = [
  "Connect GitHub in your browser",
  "See risks ranked across your repos",
  "Get plain answers with Simplify",
  "Preview fixes and open pull requests",
  "Check new AI connections before merging",
];

const teamFeatures = [
  "One dashboard for every team and finding",
  "Organizations, roles, and audit history",
  "One-click remediation with rollback",
  "Just-in-Time access with approvals and automatic expiration",
  "Single sign-on and organization-wide policies",
];

const Pricing = () => {
  const headerRef = useScrollReveal<HTMLDivElement>();
  return (
    <section id="pricing" className="py-16 px-6">
      <div className="max-w-5xl mx-auto">
        <div ref={headerRef} className="reveal text-center mb-12 space-y-4">
          <p className="section-kicker">Get started</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.04em]">Start free. Bring your whole team.</h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Built for founders, small teams, and vibe coders who review their own security.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-8 flex flex-col bg-card border-primary/40 relative">
            <div className="absolute -top-4 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-gradient-to-r from-primary via-secondary to-accent text-xs font-semibold whitespace-nowrap text-background">
              In your browser
            </div>

            <div className="mb-6 pt-4">
              <h3 className="text-2xl font-bold mb-2">Boppi for GitHub</h3>
              <div className="flex flex-wrap items-baseline gap-1 mb-2">
                <span className="text-5xl font-bold">Free</span>
                <span className="text-muted-foreground text-sm">beta</span>
              </div>
              <p className="text-sm text-muted-foreground">
                No installation needed.
              </p>
            </div>

            <ul className="space-y-3 mb-8 flex-grow">
              {betaFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              className="w-full bg-primary hover:bg-primary/90 text-primary-foreground font-mono font-semibold"
              asChild
            >
              <a href={LINKS.beta}>Sign up for the beta</a>
            </Button>
          </Card>

          <Card className="p-8 flex flex-col bg-card border-border hover:border-secondary/50 transition-colors duration-200">
            <div className="mb-6 pt-4">
              <h3 className="text-2xl font-bold mb-2">Boppi Cloud & Control</h3>
              <div className="flex flex-wrap items-baseline gap-1 mb-2">
                <span className="text-5xl font-bold">Free beta</span>
                <span className="text-muted-foreground text-sm">at beta.boppi.io</span>
              </div>
              <p className="text-sm text-muted-foreground">
                For teams and enterprises that need shared visibility, approvals, and control over AI access.
              </p>
            </div>

            <ul className="space-y-3 mb-8 flex-grow">
              {teamFeatures.map((feature) => (
                <li key={feature} className="flex items-start gap-2">
                  <Check className="w-5 h-5 text-success shrink-0 mt-0.5" />
                  <span className="text-sm">{feature}</span>
                </li>
              ))}
            </ul>

            <Button
              className="w-full bg-secondary text-secondary-foreground font-semibold hover:bg-secondary/90"
              asChild
            >
              <a href={LINKS.signup} target="_blank" rel="noopener noreferrer">Create a workspace</a>
            </Button>
            <a
              href={LINKS.talk}
              className="mt-3 text-center text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              Talk to us
            </a>
          </Card>
        </div>

        <div className="mt-12 text-center text-sm text-muted-foreground">
          <p>The team workspace is a free beta at beta.boppi.io. Need enterprise features? Talk to us.</p>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
