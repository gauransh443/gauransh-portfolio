import { motion, useScroll, useSpring } from "framer-motion";
import { Menu, X } from "lucide-react";
import { useState } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";

const NAV_ITEMS = [
  { label: "01 Intro", href: "#intro" },
  { label: "02 About", href: "#about" },
  { label: "03 Skills", href: "#skills" },
  { label: "04 Projects", href: "#projects" },
  { label: "05 Open Source", href: "#opensource" },
  { label: "06 QA Journey", href: "#qa-journey" },
  { label: "07 Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 26,
    restDelta: 0.001,
  });

  return (
    <header className="fixed top-0 left-0 right-0 z-40 bg-[#050505]/80 backdrop-blur-md hairline-b">
      <div className="mx-auto flex max-w-[1400px] items-center justify-between px-6 py-4 md:px-12">
        <a
          href="#intro"
          className="group flex items-baseline gap-2.5 font-mono text-xs tracking-[0.2em] uppercase text-white"
        >
          <span className="inline-block h-2 w-2 rounded-full bg-[#B6FF00] transition-transform duration-300 group-hover:scale-125" />
          <span>{PORTFOLIO_DATA.personal.handle}</span>
        </a>

        <nav aria-label="Primary sections" className="hidden items-center gap-7 lg:flex">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#A1A1AA] transition-colors duration-200 hover:text-[#B6FF00]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden items-center gap-5 lg:flex">
          <a
            href={PORTFOLIO_DATA.personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-white/80 underline-offset-4 transition-colors hover:text-[#B6FF00] hover:underline"
          >
            GitHub
          </a>
          <a
            href={PORTFOLIO_DATA.personal.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-xs text-white/80 underline-offset-4 transition-colors hover:text-[#B6FF00] hover:underline"
          >
            LinkedIn
          </a>
        </div>

        <button
          type="button"
          aria-label={open ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={open}
          onClick={() => setOpen((v) => !v)}
          className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#B6FF00] hover:text-[#B6FF00] lg:hidden"
        >
          {open ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
        </button>
      </div>

      {/* Scroll progress hairline */}
      <motion.div
        style={{ scaleX, transformOrigin: "0% 50%" }}
        className="h-[2px] w-full bg-[#B6FF00]"
      />

      {/* Mobile navigation drawer */}
      {open && (
        <div className="border-t border-white/10 bg-[#050505]/95 px-6 py-6 lg:hidden">
          <ul className="flex flex-col gap-4">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="block font-mono text-sm uppercase tracking-[0.14em] text-[#A1A1AA] transition-colors hover:text-[#B6FF00]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex gap-6 border-t border-white/10 pt-4 font-mono text-xs">
            <a
              href={PORTFOLIO_DATA.personal.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#B6FF00]"
            >
              GitHub ↗
            </a>
            <a
              href={PORTFOLIO_DATA.personal.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-white hover:text-[#B6FF00]"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
