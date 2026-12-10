'use client';

import React, { useState } from 'react';
import { ProjectKit } from '@/data/projects';
import OpeningSequence from '@/components/motion/OpeningSequence';
import Navbar from '@/components/Navbar';
import HeroSection from '@/components/home/HeroSection';
import BrandManifesto from '@/components/home/BrandManifesto';
import DigitalCapabilities from '@/components/home/DigitalCapabilities';
import ClientWorkShowcase from '@/components/home/ClientWorkShowcase';
import EngineeringStory from '@/components/home/EngineeringStory';
import AcademySection from '@/components/home/AcademySection';
import PricingSection from '@/components/PricingSection';
import ConversionCTA from '@/components/home/ConversionCTA';
import Footer from '@/components/Footer';
import KitModal from '@/components/Modals';

export default function HomeExperience() {
  const [prefilledCategory, setPrefilledCategory] = useState(
    'Starter Business Website (₹15,000+)'
  );
  const [activeModalProject, setActiveModalProject] = useState<ProjectKit | null>(null);

  const handlePrefillBrief = (category: string) => {
    setPrefilledCategory(category);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      <OpeningSequence />
      <Navbar />

      <main>
        {/* Chapter 01 — The Spark (Fullscreen 3D WebGL Hero) */}
        <HeroSection />

        {/* Chapter 02 — The Manifesto (Kinetic Scroll-Linked Typography) */}
        <BrandManifesto />

        {/* Chapter 03 — Digital Capabilities (Pinned Storytelling Stage) */}
        <DigitalCapabilities onPrefillBrief={handlePrefillBrief} />

        {/* Chapter 04 — Selected Work (Pinned Horizontal Portfolio) */}
        <ClientWorkShowcase onPrefillBrief={handlePrefillBrief} />

        {/* Chapter 05 — Engineering in Motion (Reversible 5-Stage Timeline) */}
        <EngineeringStory />

        {/* Chapter 06 — Academy (Preserved 10 Kits + Free VeriCred Kit) */}
        <AcademySection onOpenKitModal={(proj) => setActiveModalProject(proj)} />

        {/* Transparent Pricing Tracks */}
        <PricingSection onPrefillBrief={handlePrefillBrief} />

        {/* Chapter 07 — Final Experience & WhatsApp Brief Builder */}
        <ConversionCTA prefilledCategory={prefilledCategory} />
      </main>

      <Footer />

      <KitModal
        project={activeModalProject}
        onClose={() => setActiveModalProject(null)}
      />
    </>
  );
}
