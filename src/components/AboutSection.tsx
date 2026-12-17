import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";
import { useReducedMotion } from "../hooks/useReducedMotion";

gsap.registerPlugin(ScrollTrigger);

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const parallaxRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from(".about-reveal", {
        y: 36,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: "power3.out",
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
          once: true,
        },
      });

      if (parallaxRef.current) {
        gsap.to(parallaxRef.current, {
          yPercent: -18,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top bottom",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden px-6 py-28 hairline-t md:px-12 md:py-40"
    >
      <div
        ref={parallaxRef}
        aria-hidden="true"
        className="pointer-events-none absolute -left-8 top-16 select-none font-cursive text-[18vw] italic leading-none text-white/[0.025]"
      >
        Story
      </div>

      <div className="mx-auto max-w-[1400px]">
        <div className="about-reveal mb-12 flex items-center justify-between">
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-[#B6FF00]">
            02 // About Me
          </span>
          <span className="font-mono text-xs text-[#A1A1AA]">
            B.Tech CSE · Cyber Security
          </span>
        </div>

        {/* Expressive typographic storytelling — zero card grid */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <h2 className="about-reveal font-display text-3xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
              Understanding systems{" "}
              <span className="font-cursive font-semibold italic text-[#B6FF00]">
                from the inside out
              </span>{" "}
              and verifying every edge case.
            </h2>
          </div>

          <div className="space-y-6 text-base leading-relaxed text-[#A1A1AA] sm:text-lg lg:col-span-7 lg:col-start-5">
            <p className="about-reveal">
              I&apos;m <span className="text-white font-medium">Gauransh Kumar Verma</span>, a
              Computer Science &amp; Engineering student specializing in{" "}
              <span className="text-white">Cyber Security</span>. My curiosity starts at how
              software operates beneath the surface—whether that means tracing control flow in C
              and C++ or working directly in a Linux environment.
            </p>
            <p className="about-reveal">
              Alongside building foundational programs and hackathon prototypes, I&apos;m actively
              growing into{" "}
              <span className="font-cursive text-2xl italic text-[#B6FF00]">
                Python development
              </span>{" "}
              and{" "}
              <span className="text-white">software quality engineering</span>—learning how
              thoughtful testing and automation catch issues before users ever encounter them.
            </p>
            <p className="about-reveal font-mono text-xs uppercase tracking-[0.18em] text-white/70 pt-4">
              — Always learning · Building in public · Open to collaborate
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
