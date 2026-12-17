import { motion } from "framer-motion";
import { ArrowUpRight, GitBranch, Github } from "lucide-react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { useGitHubProfile } from "../hooks/useGitHubProfile";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { MagneticButton } from "./MagneticButton";

export function OpenSourceSection() {
  const reducedMotion = useReducedMotion();
  const github = useGitHubProfile(PORTFOLIO_DATA.personal.handle);

  return (
    <section
      id="opensource"
      className="relative px-6 py-28 hairline-t md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1400px]">
        <div className="grid grid-cols-1 gap-16 lg:grid-cols-12">
          {/* Left Column: Real GitHub Profile Overview */}
          <div className="lg:col-span-5">
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B6FF00]">
              05 // Open Source
            </span>
            <h2 className="mt-4 font-display text-4xl font-bold leading-tight tracking-tight text-white sm:text-5xl">
              Learning &amp; building{" "}
              <span className="font-cursive font-semibold italic text-[#B6FF00]">
                in public
              </span>
              .
            </h2>

            <p className="mt-6 text-base leading-relaxed text-[#A1A1AA]">
              {github.bio}
            </p>

            <div className="mt-8 border-t border-b border-white/10 py-6 font-mono text-xs">
              <div className="flex items-center justify-between py-2">
                <span className="text-[#A1A1AA]">GitHub Handle</span>
                <span className="text-white">@{PORTFOLIO_DATA.personal.handle}</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-[#A1A1AA]">Public Repositories</span>
                <span className="text-[#B6FF00]">
                  {github.publicRepos} {github.isLive ? "(live)" : ""}
                </span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-[#A1A1AA]">Focus</span>
                <span className="text-white">PRs, Issues &amp; Code Exploration</span>
              </div>
            </div>

            <div className="mt-8">
              <MagneticButton
                href={PORTFOLIO_DATA.personal.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 border border-[#B6FF00] px-6 py-3.5 font-mono text-xs uppercase tracking-[0.16em] text-[#B6FF00] transition-colors hover:bg-[#B6FF00] hover:text-[#050505]"
              >
                <Github className="h-4 w-4" />
                <span>Explore @gauransh443</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </MagneticButton>
            </div>
          </div>

          {/* Right Column: Real Open-Source Contributions & Recent Repositories */}
          <div className="space-y-12 lg:col-span-7">
            <div>
              <div className="mb-6 font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
                Open-Source Activity &amp; Upstream Repositories
              </div>
              <div className="divide-y divide-white/10 border-t border-b border-white/10">
                {PORTFOLIO_DATA.openSourceContributions.map((item, idx) => (
                  <motion.a
                    key={item.repo}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={reducedMotion ? false : { opacity: 0, x: 16 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true, amount: 0.25 }}
                    transition={{ duration: 0.5, delay: idx * 0.06 }}
                    className="group flex flex-col justify-between gap-4 py-6 sm:flex-row sm:items-start"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2.5">
                        <GitBranch className="h-4 w-4 text-[#B6FF00]" />
                        <span className="font-mono text-sm font-medium text-white transition-colors group-hover:text-[#B6FF00]">
                          {item.repo}
                        </span>
                      </div>
                      <p className="max-w-xl text-sm leading-relaxed text-[#A1A1AA]">
                        {item.summary}
                      </p>
                    </div>
                    <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-white/70 transition-colors group-hover:text-[#B6FF00]">
                      <span>{item.activity}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </span>
                  </motion.a>
                ))}
              </div>
            </div>

            <div>
              <div className="mb-5 font-mono text-xs uppercase tracking-[0.2em] text-[#A1A1AA]">
                Recent Public Repositories ({github.isLive ? "Synced via GitHub API" : "Public Profile"})
              </div>
              <div className="grid grid-cols-1 gap-x-8 gap-y-4 sm:grid-cols-2">
                {github.repos.map((repo) => (
                  <a
                    key={repo.name}
                    href={repo.html_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between border-b border-white/10 py-3 transition-colors hover:border-[#B6FF00]"
                  >
                    <div className="min-w-0 pr-3">
                      <div className="truncate font-mono text-xs text-white group-hover:text-[#B6FF00]">
                        {repo.name}
                      </div>
                      <div className="truncate font-mono text-[11px] text-[#A1A1AA]">
                        {repo.language ?? (repo.fork ? "Open-source fork" : "Repository")}
                      </div>
                    </div>
                    <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[#A1A1AA] group-hover:text-[#B6FF00]" />
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
