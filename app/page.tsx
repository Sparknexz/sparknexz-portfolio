'use client';

import React, { useState, useEffect } from 'react';
import Navbar from '@/components/Navbar';
import HeroAperture from '@/components/HeroAperture';
import VelocityMarquee from '@/components/VelocityMarquee';
import LiveWorkShowcase from '@/components/LiveWorkShowcase';
import BlueprintMorph from '@/components/BlueprintMorph';
import ProjectRunway from '@/components/ProjectRunway';
import StartBuildingFreeSection from '@/components/StartBuildingFreeSection';
import PricingSection from '@/components/PricingSection';
import ContactSection from '@/components/ContactSection';
import Footer from '@/components/Footer';
import KitModal from '@/components/Modals';
import { ProjectKit } from '@/data/projects';

export default function HomePage() {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeChapter, setActiveChapter] = useState('01 / OVERVIEW');
  const [prefilledCategory, setPrefilledCategory] = useState('Starter Business Website (₹15,000+)');
  const [activeModalProject, setActiveModalProject] = useState<ProjectKit | null>(null);

  useEffect(() => {
    let animId: number;

    const handleScroll = () => {
      const scrollY = window.scrollY;
      const docHeight = document.documentElement.scrollHeight - window.innerHeight;
      const percent = docHeight > 0 ? Math.min(Math.round((scrollY / docHeight) * 100), 100) : 0;
      setScrollProgress(percent);

      // Chapter detection
      const sections = document.querySelectorAll<HTMLElement>('section[data-chapter]');
      sections.forEach((sec) => {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.4 && rect.bottom >= window.innerHeight * 0.25) {
          const chapter = sec.getAttribute('data-chapter');
          if (chapter) {
            setActiveChapter(chapter);
          }
        }
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(animId);
      animId = requestAnimationFrame(handleScroll);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      cancelAnimationFrame(animId);
    };
  }, []);

  const handlePrefillBrief = (category: string) => {
    setPrefilledCategory(category);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top Magnetic Scroll Progress & Chapter Bar */}
      <Navbar
        scrollProgress={scrollProgress}
        activeChapter={activeChapter}
      />

      <main>
        {/* 1. Hero: Kinetic Aperture & Split-Mask Reveal */}
        <HeroAperture />

        {/* Scroll-Velocity Dual Marquee */}
        <VelocityMarquee />

        {/* 2. Live Client Work Showcase (3D Tilt Browser Frames) */}
        <LiveWorkShowcase onPrefillBrief={handlePrefillBrief} />

        {/* 3. Pinned Split-Screen Blueprint Morph */}
        <BlueprintMorph />

        {/* 4. Horizontal Project Runway (10 Final-Year Kits) */}
        <ProjectRunway onOpenKitModal={(proj) => setActiveModalProject(proj)} />

        {/* 4B. Start Building for Free (Open Sample Kit) */}
        <StartBuildingFreeSection />

        {/* 5. Transparent Pricing (Audience Toggle) */}
        <PricingSection onPrefillBrief={handlePrefillBrief} />

        {/* 6. Instant WhatsApp Project Brief Builder */}
        <ContactSection prefilledCategory={prefilledCategory} />
      </main>

      {/* Architectural Footer */}
      <Footer />

      {/* ZIP Kit Inspector Modal */}
      <KitModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </>
  );
}
