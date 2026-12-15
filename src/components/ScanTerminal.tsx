import { useEffect, useRef, useState } from "react";
import { RefreshCcw } from "lucide-react";
const FILE = ".github/workflows/review.yml";

type Line = {
  text: string;
  tone?: "dim" | "head" | "ok" | "crit" | "high" | "fix";
  delay?: number;
  block?: boolean;
};

const LINES: Line[] = [
  { text: "" },
  { text: "WORKFLOW", tone: "head" },
  { text: "  ✓ Review agent", tone: "ok", delay: 350 },
  { text: "  ! Can write to the repo", tone: "high", delay: 400 },
  { text: "" },
  { text: "SIMPLIFY", tone: "head" },
  { text: "  To summarize code, this agent only needs to read it.", delay: 450 },
  { text: "" },
  { text: "FIX PREVIEW", tone: "fix" },
  { text: "  permissions:", block: true },
  { text: "    - contents: write", tone: "crit", block: true, delay: 300 },
  { text: "    + contents: read", tone: "ok", block: true },
];

const TONE_CLASS: Record<NonNullable<Line["tone"]>, string> = {
  dim: "text-muted-foreground",
  head: "text-secondary font-semibold",
  ok: "text-success",
  crit: "text-red-300",
  high: "text-amber-300",
  fix: "text-accent font-semibold",
};

const LINE_DELAY = 70;
const TYPE_DELAY = 32;

const ScanTerminal = () => {
  const [typed, setTyped] = useState(0);
  const [count, setCount] = useState(0);
  const [run, setRun] = useState(0);
  const bodyRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setTyped(0);
    setCount(0);
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setTyped(FILE.length);
      setCount(LINES.length);
      return;
    }
    let cancelled = false;
    let t = 0;
    let i = 0;

    const typeNext = () => {
      if (cancelled) return;
      t += 1;
      setTyped(t);
      if (t < FILE.length) {
        setTimeout(typeNext, TYPE_DELAY);
      } else {
        setTimeout(step, 500);
      }
    };

    const step = () => {
      if (cancelled) return;
      i += 1;
      setCount(i);
      if (i >= LINES.length) return;
      setTimeout(step, LINES[i - 1].delay ?? LINE_DELAY);
    };

    const first = setTimeout(typeNext, 500);
    return () => {
      cancelled = true;
      clearTimeout(first);
    };
  }, [run]);

  useEffect(() => {
    const body = bodyRef.current;
    if (!body) return;
    body.scrollTo({ top: body.scrollHeight, behavior: "smooth" });
  }, [count]);

  const finished = count >= LINES.length;

  return (
    <div className="relative">
      <div
        className="absolute -inset-px rounded-2xl bg-gradient-to-br from-primary/40 via-secondary/30 to-accent/40 opacity-60 blur-[2px]"
        aria-hidden="true"
      />
      <div className="relative rounded-2xl border border-white/10 bg-[hsl(240_35%_5%)] shadow-[0_30px_90px_-30px_hsl(310_90%_85%/0.35)] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-2.5 border-b border-white/5 bg-white/[0.03]">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-[#ff5f57]" />
            <span className="w-3 h-3 rounded-full bg-[#febc2e]" />
            <span className="w-3 h-3 rounded-full bg-[#28c840]" />
          </div>
          <span className="text-[11px] font-mono text-muted-foreground tracking-wide">Example finding</span>
          <button
            type="button"
            onClick={() => setRun((r) => r + 1)}
            className="inline-flex items-center gap-1.5 text-[11px] font-mono text-muted-foreground hover:text-foreground transition-colors"
          >
            <RefreshCcw className="w-3 h-3" />
            replay
          </button>
        </div>

        <div
          ref={bodyRef}
          className="font-mono text-xs md:text-sm !leading-[1.65] p-4 md:p-7 h-[350px] md:h-[380px] overflow-y-auto scroll-smooth"
          aria-live="polite"
        >
          <div className="text-foreground mb-2">
            <span className="text-accent select-none">➜ </span>
            <span className="text-secondary select-none">~ </span>
            {FILE.slice(0, typed)}
            {!finished && typed < FILE.length && (
              <span className="inline-block w-[7px] h-[14px] bg-foreground/80 align-middle ml-px animate-boppi-caret" />
            )}
          </div>

          {LINES.slice(0, count).map((line, i) => {
            const indent = line.text.match(/^ */)?.[0].length ?? 0;
            return (
              <div
                key={`${run}-${i}`}
                className={`whitespace-pre-wrap [overflow-wrap:anywhere] animate-boppi-pop ${TONE_CLASS[line.tone ?? "dim"]} ${
                  line.block ? "bg-accent/[0.07] border-l-2 border-accent/60 -mx-2 px-2" : ""
                }`}
                style={{ paddingLeft: `calc(${indent}ch + ${line.block ? "0.5rem" : "0px"})`, textIndent: 0 }}
              >
                {line.text.trimStart() || " "}
              </div>
            );
          })}

          {!finished && typed >= FILE.length && (
            <span className="inline-block w-[7px] h-[14px] bg-foreground/80 align-middle animate-boppi-caret" />
          )}
          {finished && (
            <div className="mt-2 text-foreground">
              <span className="text-accent select-none">➜ </span>
              <span className="text-secondary select-none">~ </span>
              <span className="inline-block w-[7px] h-[14px] bg-foreground/80 align-middle animate-boppi-caret" />
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ScanTerminal;
