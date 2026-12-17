import { AnimatePresence, motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, ArrowUpRight, Github, Linkedin } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { PORTFOLIO_DATA } from "../data/portfolioData";
import { useReducedMotion } from "../hooks/useReducedMotion";
import { AnimatedTerminal } from "./AnimatedTerminal";
import { MagneticButton } from "./MagneticButton";

gsap.registerPlugin(ScrollTrigger);

export function HeroIntro() {
  const reducedMotion = useReducedMotion();
  const [introDone, setIntroDone] = useState<boolean>(reducedMotion);
  const [roleIndex, setRoleIndex] = useState(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const watermarkRef = useRef<HTMLDivElement | null>(null);

  // Lock body scroll briefly during the 1.85s cinematic zoom-in intro
  useEffect(() => {
    if (reducedMotion || introDone) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const timer = window.setTimeout(() => {
      setIntroDone(true);
      document.body.style.overflow = prevOverflow;
    }, 1900);

    return () => {
      window.clearTimeout(timer);
      document.body.style.overflow = prevOverflow;
    };
  }, [reducedMotion, introDone]);

  // Dynamic role text rotation
  useEffect(() => {
    if (reducedMotion) return;
    const interval = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % PORTFOLIO_DATA.personal.roles.length);
    }, 2600);
    return () => window.clearInterval(interval);
  }, [reducedMotion]);

  // GSAP subtle parallax on background typographic watermark
  useEffect(() => {
    if (reducedMotion || !watermarkRef.current || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.to(watermarkRef.current, {
        yPercent: 22,
        ease: "none",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const currentRole = PORTFOLIO_DATA.personal.roles[roleIndex];

  return (
    <>
      {/* =====================================================================
          CINEMATIC ZOOM-IN OPENING INTRO (Black -> Tiny Distant Name -> Zoom)
          ===================================================================== */}
      <AnimatePresence>
        {!introDone && (
          <motion.div
            key="cinematic-intro"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.65, ease: [0.16, 1, 0.3, 1] } }}
            className="fixed inset-0 z-50 flex items-center justify-center overflow-hidden bg-[#050505]"
            aria-label="Opening intro animation"
          >
            {/* Expanding neon lime radial light behind zooming name */}
            <motion.div
              aria-hidden="true"
              initial={{ scale: 0.1, opacity: 0 }}
              animate={{
                scale: [0.1, 1.35, 1.15],
                opacity: [0, 0.45, 0.2],
              }}
              transition={{ duration: 1.75, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute h-[420px] w-[420px] rounded-full bg-[#B6FF00] blur-[140px]"
            />

            {/* Distant tiny name zooming forward with subtle motion blur */}
            <motion.div
              initial={{
                scale: 0.04,
                opacity: 0.15,
                letterSpacing: "0.55em",
                filter: "blur(8px)",
              }}
              animate={{
                scale: [0.04, 0.42, 1.08, 1],
                opacity: [0.15, 0.9, 1, 1],
                letterSpacing: ["0.55em", "0.22em", "-0.02em", "-0.03em"],
                filter: ["blur(8px)", "blur(4px)", "blur(1px)", "blur(0px)"],
              }}
              transition={{
                duration: 1.65,
                times: [0, 0.45, 0.85, 1],
                ease: [0.16, 1, 0.3, 1],
              }}
              className="relative select-none px-4 text-center"
            >
              <span className="block font-display text-5xl font-extrabold tracking-tight text-white drop-shadow-[0_0_32px_rgba(182,255,0,0.45)] sm:text-7xl md:text-9xl">
                {PORTFOLIO_DATA.personal.firstName}
              </span>
              <span className="pointer-events-none -mt-5 block font-script text-4xl text-[#B6FF00] sm:-mt-8 sm:text-6xl md:-mt-10 md:text-7xl">
                Kumar Verma
              </span>
            </motion.div>

            <button
              type="button"
              onClick={() => {
                setIntroDone(true);
                document.body.style.overflow = "";
              }}
              className="absolute bottom-8 right-8 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA] transition-colors hover:text-[#B6FF00]"
            >
              Skip intro →
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          SECTION 01 — INTRODUCTION (IMMEDIATE IMMERSIVE HERO)
          ===================================================================== */}
      <section
        id="intro"
        ref={sectionRef}
        className="relative flex min-h-screen flex-col justify-between overflow-hidden px-6 pt-32 pb-16 md:px-12 lg:pt-36"
      >
        {/* Parallax Oversized Watermark */}
        <div
          ref={watermarkRef}
          aria-hidden="true"
          className="pointer-events-none absolute top-20 right-[-6%] select-none font-display text-[22vw] font-extrabold leading-none text-white/[0.025]"
        >
          01
        </div>

        <div className="mx-auto w-full max-w-[1400px]">
          {/* Top Metadata Strip */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, y: 18 }}
            animate={introDone ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            className="mb-12 flex flex-wrap items-center justify-between gap-4 border-b border-white/10 pb-5"
          >
            <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B6FF00]">
              01 // Introduction
            </span>
            <span className="font-mono text-xs uppercase tracking-[0.18em] text-[#A1A1AA]">
              {PORTFOLIO_DATA.personal.degree}
            </span>
          </motion.div>

          {/* Overlapping & Contrasting Bold + Cursive Name Sculpture */}
          <motion.div
            initial={reducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={introDone ? { opacity: 1, scale: 1 } : undefined}
            transition={{ duration: 0.85, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="relative mb-12"
          >
            <div className="relative inline-block">
              <h1 className="font-display text-[13vw] font-extrabold leading-[0.86] tracking-[-0.04em] text-white sm:text-[11vw] lg:text-[9.5rem]">
                {PORTFOLIO_DATA.personal.firstName}
              </h1>
              {/* Overlapping handwritten cursive signature layer */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -bottom-4 left-2 font-script text-[10vw] leading-none text-[#B6FF00] drop-shadow-[0_4px_24px_rgba(5,5,5,0.95)] sm:-bottom-6 sm:left-6 sm:text-[7.5vw] lg:-bottom-8 lg:text-[6.2rem]"
              >
                Gauransh Kumar Verma
              </span>
            </div>
          </motion.div>

          {/* Split Editorial Statement + Animated Terminal */}
          <div className="mt-14 grid grid-cols-1 items-end gap-12 lg:grid-cols-12 lg:gap-16">
            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={introDone ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.8, delay: 0.18, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-7"
            >
              <p className="font-display text-2xl font-bold tracking-tight text-white sm:text-4xl">
                Hey, I&apos;m Gauransh.
              </p>

              <p className="mt-2 font-cursive text-3xl italic font-semibold leading-snug text-[#B6FF00] sm:text-4xl">
                {PORTFOLIO_DATA.personal.tagline}
              </p>

              {/* Dynamic Role Text Animation */}
              <div
                aria-live="polite"
                className="mt-6 flex flex-wrap items-center gap-3 font-mono text-sm sm:text-base"
              >
                <span className="text-[#A1A1AA]">currently_</span>
                <div className="relative h-7 overflow-hidden border-b border-[#B6FF00]/60 pr-2">
                  <AnimatePresence mode="wait">
                    <motion.span
                      key={currentRole}
                      initial={reducedMotion ? false : { y: 18, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      exit={reducedMotion ? undefined : { y: -18, opacity: 0 }}
                      transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                      className="block font-medium text-white"
                    >
                      {currentRole}
                    </motion.span>
                  </AnimatePresence>
                </div>
              </div>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-[#A1A1AA] sm:text-lg">
                {PORTFOLIO_DATA.personal.introStatement}
              </p>

              {/* Magnetic CTAs & Social Links */}
              <div className="mt-9 flex flex-wrap items-center gap-4">
                <MagneticButton
                  href="#projects"
                  className="inline-flex items-center gap-2.5 bg-[#B6FF00] px-6 py-3.5 font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#050505] transition-transform hover:shadow-[0_0_28px_rgba(182,255,0,0.35)]"
                >
                  <span>View Work</span>
                  <ArrowDownRight className="h-4 w-4" />
                </MagneticButton>

                <MagneticButton
                  href={PORTFOLIO_DATA.personal.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-white transition-colors hover:border-[#B6FF00] hover:text-[#B6FF00]"
                >
                  <Github className="h-4 w-4" />
                  <span>gauransh443</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>

                <MagneticButton
                  href={PORTFOLIO_DATA.personal.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 px-5 py-3.5 font-mono text-xs uppercase tracking-[0.15em] text-white transition-colors hover:border-[#B6FF00] hover:text-[#B6FF00]"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </motion.div>

            <motion.div
              initial={reducedMotion ? false : { opacity: 0, y: 24 }}
              animate={introDone ? { opacity: 1, y: 0 } : undefined}
              transition={{ duration: 0.85, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-5"
            >
              <AnimatedTerminal />
            </motion.div>
          </div>
        </div>

        {/* Bottom Scroll Cue */}
        <div className="mx-auto mt-14 flex w-full max-w-[1400px] items-center justify-between border-t border-white/10 pt-5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#A1A1AA]">
          <span>Scroll to explore</span>
          <span className="text-[#B6FF00]">↓ 02 / About Me</span>
        </div>
      </section>
    </>
  );
}
