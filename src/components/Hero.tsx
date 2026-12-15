import { ArrowRight } from "lucide-react";
import ScanTerminal from "@/components/ScanTerminal";
import { LINKS } from "@/lib/links";

const Hero = () => {
  return (
    <section className="relative px-6 pt-14 pb-16 md:pt-28 md:pb-32 overflow-hidden">
      <div className="max-w-7xl mx-auto relative z-10 grid grid-cols-1 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] gap-10 lg:gap-20 items-center">
        <div>
          <p className="section-kicker flex items-center gap-2 !mb-6">
            <span className="w-2 h-2 rounded-full bg-success" aria-hidden="true" />
            Boppi · GitHub beta
          </p>
          <h1 className="mb-7 text-[2.65rem] md:text-6xl xl:text-[4.25rem] font-semibold tracking-[-0.055em] leading-[1.04] [text-wrap:balance]">
            <span className="sr-only">Boppi. </span>AI coding security for teams without a security team.
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground leading-relaxed mb-8 max-w-xl">
            Connect GitHub. In seconds, see AI tools, MCP servers, leaked keys, and risky agent workflows across all your repos in one view, ranked by what to fix first.
          </p>

          <div className="flex flex-col sm:flex-row sm:flex-wrap sm:items-center gap-4">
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

        </div>
        <div className="min-w-0">
          <ScanTerminal />
          <p className="mt-4 text-xs text-muted-foreground text-center leading-relaxed">
            Example only. Repo permissions show possible access, not activity.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Hero;
