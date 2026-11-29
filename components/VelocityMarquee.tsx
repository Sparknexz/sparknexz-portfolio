'use client';

import React, { useEffect, useRef } from 'react';

export default function VelocityMarquee() {
  const marqueeRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let marqueeOffset = 0;
    let marqueeDirection = -1;
    let animId: number;

    const tick = () => {
      const scrollY = window.scrollY;
      const delta = scrollY - lastScrollY;

      if (delta > 0) marqueeDirection = -1;
      else if (delta < 0) marqueeDirection = 1;

      const speed = 0.65 + Math.min(Math.abs(delta) * 0.2, 5.0);
      marqueeOffset += marqueeDirection * speed;
      if (marqueeOffset <= -1250) marqueeOffset = 0;
      if (marqueeOffset > 0) marqueeOffset = -1250;

      if (marqueeRef.current) {
        marqueeRef.current.style.transform = `translate3d(${marqueeOffset.toFixed(1)}px, 0, 0)`;
      }

      lastScrollY = scrollY;
      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(animId);
    };
  }, []);

  return (
    <div className="py-4 bg-obsidian text-alabaster border-y border-stone-800 overflow-hidden select-none">
      <div
        id="velocityMarquee"
        ref={marqueeRef}
        className="flex whitespace-nowrap gap-8 font-mono text-xs sm:text-sm font-bold tracking-wider uppercase will-change-transform"
      >
        <span className="flex items-center gap-3">
          <span className="text-azure-light">◆</span> YUVASPETCARE.IN LIVE DEPLOYMENT
        </span>
        <span className="flex items-center gap-3">
          <span className="text-emerald-400">◆</span> YUVANATURALS D2C STOREFRONT
        </span>
        <span className="flex items-center gap-3">
          <span className="text-azure-light">◆</span> FULL-STACK REACT &amp; NODE APPS
        </span>
        <span className="flex items-center gap-3">
          <span className="text-emerald-400">◆</span> 10 FINAL-YEAR AI &amp; WEB PROJECT KITS
        </span>
        <span className="flex items-center gap-3">
          <span className="text-azure-light">◆</span> 60-PAGE IEEE REPORT &amp; PPT BUNDLES
        </span>
        <span className="flex items-center gap-3">
          <span className="text-emerald-400">◆</span> 1-ON-1 ANYDESK LOCAL SETUP
        </span>
        {/* Seamless Repeat */}
        <span className="flex items-center gap-3">
          <span className="text-azure-light">◆</span> YUVASPETCARE.IN LIVE DEPLOYMENT
        </span>
        <span className="flex items-center gap-3">
          <span className="text-emerald-400">◆</span> YUVANATURALS D2C STOREFRONT
        </span>
        <span className="flex items-center gap-3">
          <span className="text-azure-light">◆</span> FULL-STACK REACT &amp; NODE APPS
        </span>
        <span className="flex items-center gap-3">
          <span className="text-emerald-400">◆</span> 10 FINAL-YEAR AI &amp; WEB PROJECT KITS
        </span>
        <span className="flex items-center gap-3">
          <span className="text-azure-light">◆</span> 60-PAGE IEEE REPORT &amp; PPT BUNDLES
        </span>
        <span className="flex items-center gap-3">
          <span className="text-emerald-400">◆</span> 1-ON-1 ANYDESK LOCAL SETUP
        </span>
      </div>
    </div>
  );
}
