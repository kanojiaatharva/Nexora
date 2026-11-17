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
      {/* Layered Atmospheric Background Environment (Subtle Champagne & Smoked Plum) */}
      <div className="pointer-events-none fixed inset-0 -z-20 overflow-hidden select-none">
        {/* Top-Right Champagne Radial Light */}
        <div
          className="absolute -top-40 right-[-10%] w-[800px] h-[800px] rounded-full opacity-70 blur-[160px]"
          style={{
            background: 'radial-gradient(circle, rgba(198, 163, 106, 0.12) 0%, rgba(198, 163, 106, 0) 70%)',
          }}
        />
        {/* Mid-Left Smoked Plum Deep Light */}
        <div
          className="absolute top-[35%] -left-32 w-[750px] h-[750px] rounded-full opacity-65 blur-[170px]"
          style={{
            background: 'radial-gradient(circle, rgba(48, 41, 54, 0.6) 0%, rgba(48, 41, 54, 0) 70%)',
          }}
        />
        {/* Bottom Center Bronze-Champagne Ambient Glow */}
        <div
          className="absolute bottom-[-10%] left-1/2 -translate-x-1/2 w-[900px] h-[700px] rounded-full opacity-60 blur-[180px]"
          style={{
            background: 'radial-gradient(ellipse, rgba(198, 163, 106, 0.10) 0%, rgba(198, 163, 106, 0) 70%)',
          }}
        />
      </div>

      {/* Top Reading Progress Bar */}
      <ProgressBar />

      {/* Floating Glass Navigation */}
      <Navbar />

      {/* Main Experience Layout */}
      <main id="main-content" className="relative z-10">
        <Hero />
        <Features />
        <Testimonials />
        <FinalCTA />
      </main>

      {/* Persistent Sticky CTA (Desktop capsule + Mobile bar) */}
      <StickyCTA />

      {/* Luxury Minimalist Footer */}
      <Footer />
    </div>
  );
};

export default App;
