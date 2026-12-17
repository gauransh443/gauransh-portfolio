import { motion } from "framer-motion";
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail } from "lucide-react";
import { useState } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { MagneticButton } from "./MagneticButton";

export function ContactSection() {
  const reducedMotion = useReducedMotion();
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO_DATA.personal.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PORTFOLIO_DATA.personal.email}`;
    }
  };

  return (
    <section
      id="contact"
      className="relative overflow-hidden px-6 pt-28 pb-16 hairline-t md:px-12 md:pt-40"
    >
      <div className="mx-auto max-w-[1400px]">
        <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B6FF00]">
          07 // Contact
        </span>

        {/* Oversized Memorable Typography */}
        <motion.div
          initial={reducedMotion ? false : { opacity: 0, y: 32 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="mt-8"
        >
          <h2 className="font-display text-5xl font-extrabold leading-[0.95] tracking-[-0.035em] text-white sm:text-7xl lg:text-[6.8rem]">
            Have something{" "}
            <span className="font-cursive font-semibold italic text-[#B6FF00]">
              interesting
            </span>
            <br />
            in mind?
          </h2>
        </motion.div>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
          Whether it&apos;s software development, open-source collaboration, Python scripting, or
          QA engineering—feel free to reach out.
        </p>

        {/* Magnetic Social & Email Links */}
        <div className="mt-12 flex flex-wrap items-center gap-4">
          <MagneticButton
            href={`mailto:${PORTFOLIO_DATA.personal.email}`}
            className="inline-flex items-center gap-2.5 bg-[#B6FF00] px-7 py-4 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#050505]"
          >
            <Mail className="h-4 w-4" />
            <span>{PORTFOLIO_DATA.personal.email}</span>
          </MagneticButton>

          <MagneticButton
            onClick={handleCopyEmail}
            ariaLabel="Copy email address"
            className="inline-flex items-center gap-2 border border-white/20 px-5 py-4 font-mono text-xs uppercase tracking-[0.14em] text-white transition-colors hover:border-[#B6FF00] hover:text-[#B6FF00]"
          >
            {copied ? (
              <>
                <Check className="h-4 w-4 text-[#B6FF00]" />
                <span className="text-[#B6FF00]">Copied</span>
              </>
            ) : (
              <>
                <Copy className="h-4 w-4" />
                <span>Copy Email</span>
              </>
            )}
          </MagneticButton>

          <MagneticButton
            href={PORTFOLIO_DATA.personal.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/20 px-6 py-4 font-mono text-xs uppercase tracking-[0.14em] text-white transition-colors hover:border-[#B6FF00] hover:text-[#B6FF00]"
          >
            <Github className="h-4 w-4" />
            <span>GitHub</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>

          <MagneticButton
            href={PORTFOLIO_DATA.personal.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border border-white/20 px-6 py-4 font-mono text-xs uppercase tracking-[0.14em] text-white transition-colors hover:border-[#B6FF00] hover:text-[#B6FF00]"
          >
            <Linkedin className="h-4 w-4" />
            <span>LinkedIn</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </MagneticButton>
        </div>

        {/* Minimal Footer */}
        <footer className="mt-24 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-8 font-mono text-xs text-[#A1A1AA]">
          <div>
            &copy; {new Date().getFullYear()} {PORTFOLIO_DATA.personal.fullName}
          </div>
          <div className="flex items-center gap-4">
            <span>{PORTFOLIO_DATA.personal.degree}</span>
            <span className="text-[#B6FF00]">●</span>
            <a
              href="#intro"
              className="text-white transition-colors hover:text-[#B6FF00]"
            >
              Back to top ↑
            </a>
          </div>
        </footer>
      </div>
    </section>
  );
}
