'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SectionAtmosphere from '@/components/background/SectionAtmosphere';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

const lines = [
  { words: ['Good', 'technology', 'should', 'not'], accent: [] },
  { words: ['just', 'look', 'impressive.'], accent: [] },
  { words: ['It', 'should', 'solve', 'real', 'problems.'], accent: ['solve', 'real', 'problems.'] },
];

export default function BrandManifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    const headline = headlineRef.current;
    if (!section || !headline) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      const lineEls = headline.querySelectorAll<HTMLElement>('.manifesto-line');
      const wordEls = headline.querySelectorAll<HTMLElement>('.manifesto-word');

      gsap.fromTo(
        lineEls,
        { clipPath: 'inset(0 100% 0 0)', y: 24 },
        {
          clipPath: 'inset(0 0% 0 0)',
          y: 0,
          stagger: 0.18,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 78%',
            end: 'center 55%',
            scrub: 0.7,
          },
        }
      );

      gsap.fromTo(
        wordEls,
        { opacity: 0.25 },
        {
          opacity: 1,
          stagger: 0.06,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top 68%',
            end: 'bottom 58%',
            scrub: 0.6,
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="manifesto"
      className="relative py-28 sm:py-40 lg:py-52 overflow-hidden"
    >
      <SectionAtmosphere variant="manifesto" />
      <div className="relative z-10 max-w-7xl mx-auto px-5 sm:px-8">
        <span className="block font-mono text-[11px] uppercase tracking-[0.24em] text-muted mb-8 sm:mb-12">
          CHAPTER 02 / THE MANIFESTO
        </span>

        <h2
          ref={headlineRef}
          className="font-display font-bold text-[clamp(2.2rem,5.8vw,5.25rem)] leading-[1.06] tracking-[-0.03em]"
        >
          {lines.map((line, lineIdx) => (
            <span key={lineIdx} className="manifesto-line block overflow-hidden pb-1">
              {line.words.map((word, wordIdx) => {
                const isCyan = line.accent.includes(word);
                return (
                  <span
                    key={`${lineIdx}-${wordIdx}`}
                    className={`manifesto-word inline-block mr-[0.26em] ${
                      isCyan ? 'text-cyan' : 'text-ink'
                    }`}
                  >
                    {word}
                  </span>
                );
              })}
            </span>
          ))}
        </h2>
      </div>
    </section>
  );
}
