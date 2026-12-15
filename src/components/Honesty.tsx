import { FileSearch, ShieldQuestion, Scale } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const rules = [
  {
    icon: FileSearch,
    title: "Seen in repo, not live",
    body:
      "Boppi checks what’s in your connected GitHub repos. A tool listed there may never have run.",
  },
  {
    icon: ShieldQuestion,
    title: "A finding is a reason to look",
    body:
      "A warning alone doesn’t prove an attack. A clean check can’t guarantee that everything is safe.",
  },
  {
    icon: Scale,
    title: "You decide what changes",
    body:
      "Review the proposed edit before opening a fix PR. You choose whether to merge it.",
  },
];

const questions = [
  {
    question: "Does Boppi see what my AI actually did?",
    answer: "Repo settings show what an AI tool could reach. Observed activity needs separate evidence that the tool actually tried to use that access.",
  },
  {
    question: "What does “Fix all safe ones” do?",
    answer: "It lets you review eligible fixes together. You still approve the changes and decide what to merge.",
  },
  {
    question: "How do I get started?",
    answer: "Join the beta, connect GitHub in your browser, and choose your repos. There’s nothing to install.",
  },
];

const Honesty = () => {
  const headerRef = useScrollReveal<HTMLDivElement>();
  return (
    <section id="honesty" className="py-16 px-6">
      <div className="max-w-3xl mx-auto">
        <div ref={headerRef} className="reveal text-center mb-8 space-y-3">
          <p className="section-kicker">Trust</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.04em]">Clear evidence. Your call.</h2>
          <p className="text-lg text-muted-foreground">
            Boppi shows its work, and nothing changes without your OK.
          </p>
        </div>

        <Card className="p-6 md:p-8 bg-card border-border">
          <ul className="space-y-5">
            {rules.map((rule) => {
              const Icon = rule.icon;
              return (
                <li key={rule.title} className="flex items-start gap-4">
                  <div className="shrink-0 p-2.5 rounded-xl bg-gradient-to-br from-primary/20 via-secondary/20 to-accent/20">
                    <Icon className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">{rule.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{rule.body}</p>
                  </div>
                </li>
              );
            })}
          </ul>
          <div className="mt-6 pt-5 border-t border-border/50 space-y-4" aria-label="Common questions">
            {questions.map((item) => (
              <details key={item.question}>
                <summary className="cursor-pointer font-semibold text-sm text-primary">{item.question}</summary>
                <p className="pt-3 text-sm text-muted-foreground leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-border/50 text-center">
            <a href="/privacy" className="text-sm text-primary hover:underline font-semibold">
              Read the privacy policy
            </a>
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Honesty;
