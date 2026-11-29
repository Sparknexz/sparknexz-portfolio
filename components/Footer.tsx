'use client';

import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-obsidian text-alabaster border-t border-stone-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <a href="#top" className="inline-flex items-center gap-2.5 group focus:outline-none" aria-label="SparkNexz Home">
              {/* Custom SVG Emblem (Dark Background Contrast) */}
              <svg className="w-9 h-9 shrink-0" viewBox="0 0 64 56" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M26 4L28.8 18.8L36 16.5L27.5 23.8L26 27L22.5 24.5L11 26L21.5 21.5L16.5 14L23.5 18.2L26 4Z" fill="#FAF9F6" />
                <path d="M26 27L28.5 34.5L26 49L23.2 33.8L17.5 37.5L22.2 29.8L26 27Z" fill="#38BDF8" />
                <path d="M25.5 17.5L27.2 22.8L32.2 24.5L27.2 26.2L25.5 31.5L23.8 26.2L18.8 24.5L23.8 22.8L25.5 17.5Z" fill="#38BDF8" />
                <path d="M39.5 15L32.5 39H36.8L43.8 15H39.5Z" fill="#38BDF8" />
                <path d="M47 17.5L56.5 27L47 36.5L50 39.5L62.5 27L50 14.5L47 17.5Z" fill="#38BDF8" />
              </svg>
              <span className="font-sans font-extrabold text-xl tracking-tight text-alabaster inline-flex items-baseline leading-none">
                <span>SparkNe</span>
                <span className="relative inline-block">
                  x
                  <span className="absolute top-[2.5px] right-[0.5px] w-[4.5px] h-[4.5px] rounded-[1px] bg-azure-light"></span>
                </span>
                <span>z</span>
              </span>
            </a>
            <p className="text-xs text-stone-400 mt-2.5">
              0143, Suriyampalayam, RN Pudhur, Erode, Tamil Nadu – 638005
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-semibold text-stone-300">
            <a href="tel:+919344110269" className="hover:text-azure-light transition-colors">
              +91 93441 10269
            </a>
            <a href="mailto:sparknexz@gmail.com" className="hover:text-azure-light transition-colors">
              sparknexz@gmail.com
            </a>
            <a
              href="https://www.instagram.com/spark_nexz"
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-400 hover:underline"
            >
              @spark_nexz
            </a>
          </div>
        </div>

        <div className="mt-7 pt-6 border-t border-stone-800/90 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-stone-500">
          <p>© 2026 SparkNexz. Registered Micro Enterprise (NIC 62011 &amp; 62012).</p>
          <p>Web Engineering • Custom Web Apps • Final-Year Project Kits</p>
        </div>
      </div>
    </footer>
  );
}
