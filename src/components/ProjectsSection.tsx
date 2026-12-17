import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronDown, Github } from "lucide-react";
import { useState } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { MagneticButton } from "./MagneticButton";

export function ProjectsSection() {
  const reducedMotion = useReducedMotion();
  const [activeId, setActiveId] = useState<string>(PORTFOLIO_DATA.projects[0].id);

  return (
    <section
      id="projects"
      className="relative px-6 py-28 hairline-t md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="mb-16 flex flex-wrap items-end justify-between gap-6">
          <div>
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B6FF00]">
              04 // Featured Projects
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold tracking-tight text-white sm:text-6xl">
              Selected{" "}
              <span className="font-cursive font-semibold italic text-[#B6FF00]">
                real builds
              </span>
            </h2>
          </div>
          <p className="max-w-md font-mono text-xs leading-relaxed text-[#A1A1AA]">
            Every project below links directly to its actual repository on{" "}
            <a
              href={PORTFOLIO_DATA.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white underline underline-offset-4 hover:text-[#B6FF00]"
            >
              github.com/gauransh443
            </a>
            .
          </p>
        </div>

        {/* Large interactive editorial project showcases */}
        <div className="divide-y divide-white/10 border-t border-b border-white/10">
          {PORTFOLIO_DATA.projects.map((project) => {
            const isOpen = activeId === project.id;

            return (
              <motion.article
                key={project.id}
                initial={reducedMotion ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                className="py-10 md:py-14"
              >
                <button
                  type="button"
                  onClick={() => setActiveId(isOpen ? "" : project.id)}
                  aria-expanded={isOpen}
                  className="group flex w-full flex-col justify-between gap-6 text-left md:flex-row md:items-center"
                >
                  <div className="flex items-baseline gap-6">
                    <span className="font-mono text-sm text-[#B6FF00]">{project.index}</span>
                    <div>
                      <h3 className="font-display text-3xl font-extrabold tracking-tight text-white transition-colors duration-300 group-hover:text-[#B6FF00] sm:text-5xl">
                        {project.title}
                      </h3>
                      <p className="mt-2 font-cursive text-xl italic text-[#A1A1AA] sm:text-2xl">
                        {project.subtitle}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-5 self-start md:self-center">
                    <div className="hidden flex-wrap gap-2 sm:flex">
                      {project.technologies.slice(0, 3).map((tech) => (
                        <span
                          key={tech}
                          className="border border-white/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#A1A1AA]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                    <span
                      className={`inline-flex h-10 w-10 items-center justify-center border border-white/20 text-white transition-transform duration-300 group-hover:border-[#B6FF00] group-hover:text-[#B6FF00] ${
                        isOpen ? "rotate-180 border-[#B6FF00] text-[#B6FF00]" : ""
                      }`}
                    >
                      <ChevronDown className="h-4 w-4" />
                    </span>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key={`${project.id}-panel`}
                      initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="mt-10 grid grid-cols-1 gap-10 border-l-2 border-[#B6FF00] pl-6 md:ml-10 lg:grid-cols-12">
                        <div className="space-y-5 lg:col-span-7">
                          <p className="text-base leading-relaxed text-white/90 sm:text-lg">
                            {project.description}
                          </p>
                          <ul className="space-y-2.5 font-mono text-xs leading-relaxed text-[#A1A1AA] sm:text-sm">
                            {project.highlights.map((item) => (
                              <li key={item} className="flex items-start gap-3">
                                <span className="mt-1 text-[#B6FF00]">▸</span>
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="flex flex-col justify-between gap-6 lg:col-span-5">
                          <div>
                            <div className="mb-3 font-mono text-[11px] uppercase tracking-[0.18em] text-[#A1A1AA]">
                              Technologies Used
                            </div>
                            <div className="flex flex-wrap gap-2">
                              {project.technologies.map((tech) => (
                                <span
                                  key={tech}
                                  className="border border-white/15 bg-white/[0.03] px-3 py-1.5 font-mono text-xs text-white"
                                >
                                  {tech}
                                </span>
                              ))}
                            </div>
                          </div>

                          <div className="flex flex-wrap items-center gap-4">
                            <MagneticButton
                              href={project.githubUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 bg-[#B6FF00] px-5 py-3 font-mono text-xs font-semibold uppercase tracking-[0.15em] text-[#050505]"
                            >
                              <Github className="h-4 w-4" />
                              <span>GitHub Source</span>
                              <ArrowUpRight className="h-3.5 w-3.5" />
                            </MagneticButton>

                            {project.liveUrl && (
                              <MagneticButton
                                href={project.liveUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="inline-flex items-center gap-2 border border-white/25 px-5 py-3 font-mono text-xs uppercase tracking-[0.15em] text-white transition-colors hover:border-[#B6FF00] hover:text-[#B6FF00]"
                              >
                                <span>Live Prototype</span>
                                <ArrowUpRight className="h-3.5 w-3.5" />
                              </MagneticButton>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
