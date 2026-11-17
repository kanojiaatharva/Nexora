import React from 'react';
import { ProgressBar } from '@/components/shared/ProgressBar';
import { Navbar } from '@/components/navigation/Navbar';
import { StickyCTA } from '@/components/navigation/StickyCTA';
import { Hero } from '@/sections/Hero';
import { Features } from '@/sections/Features';
import { Testimonials } from '@/sections/Testimonials';
import { FinalCTA } from '@/sections/FinalCTA';
import { Footer } from '@/components/shared/Footer';

export const App: React.FC = () => {
  return (
    <div className="relative min-h-screen bg-background text-ivory font-sans selection:bg-champagne selection:text-background overflow-x-hidden">
      {/* Top Reading Progress Bar */}
      <ProgressBar />

      {/* Floating Glass Navigation */}
      <Navbar />

      {/* Main Experience Layout */}
      <main id="main-content">
        <Hero />
        <Features />
        <Testimonials />
        <FinalCTA />
      </main>

      {/* Persistent Sticky CTA (Desktop capsule + Mobile bar) */}
      <StickyCTA />

      {/* Luxury Footer */}
      <Footer />
    </div>
  );
};

export default App;
