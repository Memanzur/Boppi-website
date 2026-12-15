import { Github, FileSearch, GitPullRequest } from "lucide-react";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const steps = [
  {
    title: "Connect GitHub",
    body: "Choose which repos to check. There’s nothing to install.",
    icon: Github,
    tone: "bg-primary/15 text-primary border-primary/30",
  },
  {
    title: "Review the top risk",
    body: "See the file behind a finding. Use Simplify for a plain language explanation.",
    icon: FileSearch,
    tone: "bg-secondary/15 text-secondary border-secondary/30",
  },
  {
    title: "Preview a fix",
    body: "Review the edit before opening a pull request. You decide what to merge.",
    icon: GitPullRequest,
    tone: "bg-accent/15 text-accent border-accent/30",
  },
];

const HowItWorks = () => {
  const headerRef = useScrollReveal<HTMLDivElement>();
  return (
    <section id="how-it-works" className="py-20 md:py-24 px-6 border-t border-border/40">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="reveal mb-14 text-center">
          <p className="section-kicker">How it works</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.04em] leading-[1.05] [text-wrap:balance]">From GitHub to your first fix.</h2>
        </div>
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-10">
          <div className="hidden md:block absolute left-[16.667%] right-[16.667%] top-7 h-px bg-gradient-to-r from-primary/50 via-secondary/50 to-border" aria-hidden="true" />
          {steps.map((item) => {
            const Icon = item.icon;
            return (
              <div key={item.title} className="relative text-center">
                <div className={`relative z-10 mx-auto w-14 h-14 rounded-2xl border flex items-center justify-center shadow-lg shadow-background/40 ${item.tone}`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="font-semibold text-lg mt-3">{item.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed mt-3">{item.body}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
