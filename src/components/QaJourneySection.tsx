import { motion } from "framer-motion";
import { FlaskConical, Terminal } from "lucide-react";
import { useState } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";

export function QaJourneySection() {
  const reducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>(
    PORTFOLIO_DATA.qaLearningTopics[0].id
  );

  const selectedTopic =
    PORTFOLIO_DATA.qaLearningTopics.find((t) => t.id === selectedId) ??
    PORTFOLIO_DATA.qaLearningTopics[0];

  return (
    <section
      id="qa-journey"
      className="relative overflow-hidden bg-[#080808] px-6 py-28 hairline-t md:px-12 md:py-36"
    >
      {/* Architectural Grid Lines specific to QA Verification visual identity */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "72px 72px",
        }}
      />

      <div className="relative mx-auto max-w-[1400px]">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.22em] text-[#B6FF00]">
              <FlaskConical className="h-3.5 w-3.5" />
              06 // QA Automation Journey
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-6xl">
              Learning how software{" "}
              <span className="font-cursive font-semibold italic text-[#B6FF00]">
                proves itself
              </span>
              .
            </h2>
          </div>

          <div className="border border-[#B6FF00]/40 bg-[#B6FF00]/5 px-4 py-2 font-mono text-xs uppercase tracking-[0.16em] text-[#B6FF00]">
            Active Learning Track
          </div>
        </div>

        <p className="mb-14 max-w-2xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          Writing code is half the craft—verifying it reliably is the other half. Alongside my
          Cyber Security coursework, I am actively learning modern testing workflows, tools, and
          automation frameworks.
        </p>

        {/* Interactive Test-Spec Runner Layout (distinctive from every other section) */}
        <div className="grid grid-cols-1 border border-white/15 bg-[#050505] lg:grid-cols-12">
          {/* Topic Selector List */}
          <div className="divide-y divide-white/10 border-b border-white/15 lg:col-span-6 lg:border-r lg:border-b-0">
            {PORTFOLIO_DATA.qaLearningTopics.map((topic, index) => {
              const active = topic.id === selectedId;
              return (
                <button
                  key={topic.id}
                  type="button"
                  onClick={() => setSelectedId(topic.id)}
                  className={`flex w-full items-center justify-between px-6 py-5 text-left transition-colors ${
                    active ? "bg-[#B6FF00]/[0.07]" : "hover:bg-white/[0.02]"
                  }`}
                >
                  <div className="flex items-center gap-4">
                    <span
                      className={`font-mono text-xs ${
                        active ? "text-[#B6FF00]" : "text-[#A1A1AA]"
                      }`}
                    >
                      0{index + 1}
                    </span>
                    <span
                      className={`font-display text-lg font-bold sm:text-xl ${
                        active ? "text-white" : "text-white/75"
                      }`}
                    >
                      {topic.name}
                    </span>
                  </div>

                  <span
                    className={`font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 border ${
                      active
                        ? "border-[#B6FF00] text-[#B6FF00]"
                        : "border-white/15 text-[#A1A1AA]"
                    }`}
                  >
                    {topic.status}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Live Spec Inspector */}
          <div className="flex flex-col justify-between p-7 sm:p-10 lg:col-span-6">
            <div>
              <div className="flex items-center justify-between border-b border-white/10 pb-4 font-mono text-xs text-[#A1A1AA]">
                <span className="inline-flex items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 text-[#B6FF00]" />
                  <span>SPECIFICATION // {selectedTopic.status}</span>
                </span>
                <span className="text-[#B6FF00]">topic: {selectedTopic.id}</span>
              </div>

              <motion.div
                key={selectedTopic.id}
                initial={reducedMotion ? false : { opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35 }}
                className="mt-8 space-y-6"
              >
                <div>
                  <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                    Currently Exploring
                  </div>
                  <h3 className="mt-2 font-display text-3xl font-bold text-white">
                    {selectedTopic.name}
                  </h3>
                </div>

                <div className="border-l-2 border-[#B6FF00] bg-white/[0.03] px-4 py-3 font-mono text-xs text-[#B6FF00] sm:text-sm">
                  $ {selectedTopic.command}
                </div>

                <p className="text-base leading-relaxed text-[#A1A1AA]">
                  {selectedTopic.focus}
                </p>
              </motion.div>
            </div>

            <div className="mt-10 border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#A1A1AA]">
              Note: Highlighted as active learning areas — growing step by step through practice.
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
