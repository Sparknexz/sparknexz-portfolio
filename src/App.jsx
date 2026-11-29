import React, { useState } from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Solutions from './components/Solutions';
import Work from './components/Work';
import Pricing from './components/Pricing';
import Process from './components/Process';
import StudentHub from './components/StudentHub';
import EstimatorAndContact from './components/EstimatorAndContact';
import Footer from './components/Footer';
import FloatingWhatsApp from './components/FloatingWhatsApp';

export default function App() {
  const [audienceMode, setAudienceMode] = useState('business'); // 'business' | 'student'

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col font-sans selection:bg-orange-100 selection:text-orange-950">
      
      {/* Sticky Top Navbar */}
      <Navbar 
        audienceMode={audienceMode} 
        setAudienceMode={setAudienceMode} 
      />

      <main className="flex-grow">
        {/* Hero Section with Dual Audience Switching */}
        <Hero 
          audienceMode={audienceMode} 
          setAudienceMode={setAudienceMode} 
        />

        {/* Core Business Solutions Bento Grid */}
        <Solutions />

        {/* Featured Client Work & Capability Showcase */}
        <Work />

        {/* Transparent Business Pricing Packages */}
        <Pricing />

        {/* 4-Step Engineering Delivery Process */}
        <Process />

        {/* Dedicated Academic Student Project Hub (10 Projects) */}
        <StudentHub />

        {/* Interactive Scope Estimator & Quick Quote Contact Form */}
        <EstimatorAndContact />
      </main>

      {/* Official Government MSME Details Footer */}
      <Footer />

      {/* Sticky Bottom-Right WhatsApp Floating Action Button */}
      <FloatingWhatsApp audienceMode={audienceMode} />

    </div>
  );
}
