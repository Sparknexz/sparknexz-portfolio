'use client';

import React, { useEffect, useRef, useState } from 'react';

const capabilitiesStack = [
  'Next.js',
  'React 18',
  'TypeScript',
  'Tailwind CSS',
  'Node.js',
  'Express',
  'Python',
  'FastAPI',
  'PostgreSQL',
  'MongoDB',
  'SQLite',
  'LangGraph',
  'WebSockets',
  'Vercel Edge',
];

/**
 * Refined monochrome technology strip with CSS continuous motion,
 * pause-on-hover, and IntersectionObserver offscreen suspension.
 */
export default function TechStrip() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(true);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        setInView(entries[0]?.isIntersecting ?? true);
      },
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <section
      id="tech-strip"
      ref={ref}
      aria-label="Core Engineering Stack"
      className={`border-y border-subtle bg-navy/50 py-4 overflow-hidden select-none marquee-track ${
        inView ? '' : 'marquee-paused'
      }`}
    >
      <div className="flex w-max marquee-inner animate-marquee-slow">
        {[0, 1].map((dup) => (
          <div key={dup} className="flex items-center gap-10 pr-10">
            {capabilitiesStack.map((tech) => (
              <span
                key={`${dup}-${tech}`}
                className="font-mono text-xs tracking-[0.16em] uppercase text-muted/80 hover:text-ink transition-colors whitespace-nowrap flex items-center gap-4"
              >
                <span className="w-1 h-1 rounded-full bg-cyan/50" aria-hidden="true" />
                <span>{tech}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
