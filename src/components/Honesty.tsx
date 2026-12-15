import { useScrollReveal } from "@/hooks/use-scroll-reveal";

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
    <section id="honesty" className="py-16 px-6 bg-card/30">
      <div className="max-w-3xl mx-auto">
        <div ref={headerRef} className="reveal text-center mb-8 space-y-3">
          <p className="section-kicker">FAQ</p>
          <h2 className="text-4xl md:text-5xl font-semibold tracking-[-0.04em]">Common questions</h2>
        </div>
        <div className="divide-y divide-border">
          <div className="divide-y divide-border" aria-label="Common questions">
            {questions.map((item) => (
              <details className="py-5" key={item.question}>
                <summary className="cursor-pointer font-semibold text-base text-primary">{item.question}</summary>
                <p className="pt-3 text-sm text-muted-foreground leading-relaxed">{item.answer}</p>
              </details>
            ))}
          </div>
          <div className="mt-6 pt-5 border-t border-border/50 text-center">
            <a href="/privacy" className="text-base text-primary hover:underline font-semibold">
              Read the privacy policy
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Honesty;
