'use client';

import React from 'react';

interface NavbarProps {
  scrollProgress: number;
  activeChapter: string;
}

export default function Navbar({ scrollProgress, activeChapter }: NavbarProps) {
  return (
    <header className="sticky top-0 z-40 bg-alabaster/90 backdrop-blur-xl border-b border-hairline">
      {/* Live Scroll Progress Hairline */}
      <div className="w-full h-[3px] bg-hairline overflow-hidden">
        <div
          id="scrollProgressBar"
          className="h-full bg-cobalt transition-none"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-2 sm:gap-4">
        {/* Brand Logo + Live Chapter Pill */}
        <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
          <a
            href="#top"
            className="inline-flex items-center gap-2.5 group focus:outline-none shrink-0"
            aria-label="SparkNexz Home"
          >
            {/* Custom SVG Emblem: Left Starburst Spark + Right '/>' Code Mark */}
            <svg
              className="w-9 h-9 sm:w-10 sm:h-10 shrink-0 transition-transform duration-300 group-hover:scale-105"
              viewBox="0 0 64 56"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              {/* Left Multi-Point Starburst Spark (Cobalt & Vivid Azure) */}
              <path
                d="M26 4L28.8 18.8L36 16.5L27.5 23.8L26 27L22.5 24.5L11 26L21.5 21.5L16.5 14L23.5 18.2L26 4Z"
                fill="#1D4ED8"
              />
              <path
                d="M26 27L28.5 34.5L26 49L23.2 33.8L17.5 37.5L22.2 29.8L26 27Z"
                fill="#0284C7"
              />
              <path
                d="M25.5 17.5L27.2 22.8L32.2 24.5L27.2 26.2L25.5 31.5L23.8 26.2L18.8 24.5L23.8 22.8L25.5 17.5Z"
                fill="#38BDF8"
              />
              {/* Right Forward Slash '/' & Angle Bracket '>' */}
              <path d="M39.5 15L32.5 39H36.8L43.8 15H39.5Z" fill="#0284C7" />
              <path
                d="M47 17.5L56.5 27L47 36.5L50 39.5L62.5 27L50 14.5L47 17.5Z"
                fill="#1D4ED8"
              />
            </svg>

            {/* Bold Geometric 'SparkNexz' Wordmark with Signature 'x' Notch Square */}
            <span className="font-sans font-extrabold text-[20px] sm:text-2xl tracking-tight text-obsidian inline-flex items-baseline leading-none whitespace-nowrap">
              <span>SparkNe</span>
              <span className="relative inline-block">
                x
                <span className="absolute top-[3px] right-[0.5px] w-[5px] h-[5px] rounded-[1px] bg-azure"></span>
              </span>
              <span>z</span>
            </span>
          </a>

          {/* Dynamic Scroll Chapter & Percentage Indicator */}
          <div className="hidden xl:flex items-center gap-2 px-2.5 sm:px-3 py-1 rounded-full bg-white border border-hairline font-mono text-[10px] sm:text-[11px] font-semibold text-stone-600 shadow-2xs shrink-0 whitespace-nowrap">
            <span className="w-1.5 h-1.5 rounded-full bg-cobalt"></span>
            <span id="activeChapterLabel">{activeChapter}</span>
            <span className="text-stone-300">|</span>
            <span id="scrollPercentText" className="text-obsidian font-bold">
              {scrollProgress}%
            </span>
          </div>
        </div>

        {/* Editorial Navigation */}
        <nav className="hidden lg:flex items-center gap-4 xl:gap-6 2xl:gap-7 text-xs font-bold uppercase tracking-wider text-stone-600 shrink-0 whitespace-nowrap">
          <a
            href="#work"
            className="hover:text-cobalt transition-colors flex items-center gap-1.5"
          >
            <span>Live Work</span>
            <span className="w-1.5 h-1.5 rounded-full bg-sage"></span>
          </a>
          <a href="#capabilities" className="hover:text-cobalt transition-colors">
            Capabilities
          </a>
          <a
            href="#projects"
            className="hover:text-cobalt transition-colors flex items-center gap-1.5"
          >
            <span>Student Kits</span>
            <span className="px-1.5 py-0.5 rounded-full bg-cobalt-soft text-cobalt border border-blue-200 text-[10px]">
              10
            </span>
          </a>
          <a href="#pricing" className="hover:text-cobalt transition-colors">
            Pricing
          </a>
          <a href="#contact" className="hover:text-cobalt transition-colors">
            Contact
          </a>
        </nav>

        {/* Right Action Buttons */}
        <div className="flex items-center gap-2 sm:gap-2.5 shrink-0 whitespace-nowrap">
          <a
            href="#projects"
            className="hidden sm:inline-flex items-center gap-1.5 px-3 py-2 xl:px-3.5 rounded-xl bg-white hover:bg-cobalt-soft text-obsidian hover:text-cobalt border border-hairline text-xs font-bold transition-all whitespace-nowrap"
          >
            <span>10 Final Year Kits</span>
          </a>
          <a
            href="https://wa.me/919344110269?text=Hi%20SparkNexz!%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20discuss%20a%20project."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 sm:gap-2 px-3 sm:px-4 py-2 sm:py-2.5 rounded-xl bg-obsidian hover:bg-cobalt text-white text-xs sm:text-sm font-bold shadow-sm transition-all whitespace-nowrap"
          >
            <span>WhatsApp Us</span>
            <svg
              className="w-3.5 h-3.5"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2.4"
                d="M14 5l7 7m0 0l-7 7m7-7H3"
              />
            </svg>
          </a>
        </div>
      </div>
    </header>
  );
}
