import { RotateCcw } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";

interface RenderedLine {
  type: "cmd" | "out";
  text: string;
}

export function AnimatedTerminal() {
  const reducedMotion = useReducedMotion();
  const [lines, setLines] = useState<RenderedLine[]>([]);
  const runIdRef = useRef(0);

  const play = useCallback(async () => {
    const id = ++runIdRef.current;
    setLines([]);

    if (reducedMotion) {
      setLines(
        PORTFOLIO_DATA.terminalLines.map((l) => ({
          type: l.type,
          text: l.text,
        }))
      );
      return;
    }

    const sleep = (ms: number) => new Promise((r) => setTimeout(r, ms));
    const built: RenderedLine[] = [];

    for (const entry of PORTFOLIO_DATA.terminalLines) {
      if (runIdRef.current !== id) return;

      if (entry.type === "cmd") {
        let current = "";
        const idx = built.length;
        built.push({ type: "cmd", text: "" });
        setLines([...built]);

        for (const ch of entry.text) {
          if (runIdRef.current !== id) return;
          current += ch;
          built[idx] = { type: "cmd", text: current };
          setLines([...built]);
          await sleep(28);
        }
        await sleep(220);
      } else {
        built.push({ type: "out", text: entry.text });
        setLines([...built]);
        await sleep(280);
      }
    }
  }, [reducedMotion]);

  useEffect(() => {
    play();
    return () => {
      runIdRef.current++;
    };
  }, [play]);

  return (
    <div className="border border-white/15 bg-[#080808]/90">
      <div className="flex items-center justify-between border-b border-white/10 px-4 py-2.5">
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.15em] text-[#A1A1AA]">
          <span className="inline-block h-2 w-2 rounded-full bg-[#B6FF00]" />
          <span>gauransh@shell — session</span>
        </div>
        <button
          type="button"
          onClick={play}
          className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.12em] text-[#A1A1AA] transition-colors hover:text-[#B6FF00]"
        >
          <RotateCcw className="h-3 w-3" />
          Replay
        </button>
      </div>

      <div
        aria-live="polite"
        className="min-h-[210px] space-y-2 px-4 py-4 font-mono text-xs leading-relaxed sm:text-[13px]"
      >
        {lines.map((line, i) =>
          line.type === "cmd" ? (
            <div key={i} className="break-words">
              <span className="text-[#B6FF00]">gauransh@dev</span>
              <span className="text-[#A1A1AA]">:~$ </span>
              <span className="text-white">{line.text}</span>
            </div>
          ) : (
            <div
              key={i}
              className="border-l border-[#B6FF00]/40 pl-3 text-[#A1A1AA]"
            >
              {line.text}
            </div>
          )
        )}
        <div className="inline-flex items-center gap-1 text-[#B6FF00]">
          <span>›</span>
          <span className="inline-block h-3.5 w-1.5 animate-pulse bg-[#B6FF00]" />
        </div>
      </div>
    </div>
  );
}
