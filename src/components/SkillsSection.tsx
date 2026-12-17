import { motion } from "framer-motion";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";

export function SkillsSection() {
  const reducedMotion = useReducedMotion();

  return (
    <section
      id="skills"
      className="relative px-6 py-28 hairline-t md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B6FF00]">
              03 // Technologies &amp; Skills
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              An honest{" "}
              <span className="font-cursive font-semibold italic text-[#B6FF00]">
                foundation
              </span>
              .
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs leading-relaxed text-[#A1A1AA]">
            No inflated percentages—just the languages, tools, and engineering areas I work with
            and study every day.
          </p>
        </div>

        {/* Continuous horizontal architectural ledger rows (no Bento/cards) */}
        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {PORTFOLIO_DATA.skillGroups.map((group, idx) => (
            <motion.div
              key={group.category}
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.65, delay: idx * 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="grid grid-cols-1 gap-8 py-10 lg:grid-cols-12 lg:items-baseline"
            >
              <div className="flex items-baseline gap-4 lg:col-span-4">
                <span className="font-mono text-xs text-[#B6FF00]">{group.index}</span>
                <h3 className="font-display text-2xl font-bold text-white sm:text-3xl">
                  {group.category}
                </h3>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-3 lg:col-span-8">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="group border-l border-white/15 pl-5 transition-colors duration-300 hover:border-[#B6FF00]"
                  >
                    <div className="font-display text-xl font-semibold text-white transition-colors duration-300 group-hover:text-[#B6FF00]">
                      {item.name}
                    </div>
                    <div className="mt-1.5 font-mono text-xs text-[#A1A1AA]">
                      {item.context}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
