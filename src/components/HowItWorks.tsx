import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const steps = [
  {
    title: "Connect GitHub",
    description:
      "Choose the repos you want Boppi to check. Everything runs in the cloud.",
  },
  {
    title: "Follow the check",
    description:
      "Watch live progress in your browser as Boppi checks your repos.",
  },
  {
    title: "Start at the top",
    description:
      "Open the highest ranked risk. Turn on Simplify to see why it matters in everyday words.",
  },
  {
    title: "Review a fix",
    description:
      "Preview the edit, then approve it to open a pull request in one click. Use “Fix all safe ones” to group eligible fixes.",
  },
  {
    title: "Check before merging",
    description:
      "An advisory check flags new AI tools, MCP servers, or exposed keys in pull requests. You decide whether to merge.",
  },
];

const HowItWorks = () => {
  const headerRef = useScrollReveal<HTMLDivElement>();
  return (
    <section id="how-it-works" className="py-16 px-6 bg-card/30">
      <div className="max-w-6xl mx-auto">
        <div ref={headerRef} className="reveal mb-14 max-w-2xl">
          <p className="section-kicker">How it works</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.04em] leading-[1.05] [text-wrap:balance]">From GitHub to your first fix.</h2>
          <p className="mt-4 text-xl text-muted-foreground">
            You review changes in the same place you review code.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-x-8 gap-y-12">
          {steps.map((step, index) => (
            <div key={step.title} className="relative">
              <div className="font-mono text-sm text-primary leading-none mb-5 select-none">
                {String(index + 1).padStart(2, "0")}
              </div>
              <h3 className="text-lg font-semibold mb-2 leading-snug">{step.title}</h3>
              <p className="text-sm text-muted-foreground leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;
