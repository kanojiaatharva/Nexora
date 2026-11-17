import React, { Suspense } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, Sparkles } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';

// Dynamic lazy import for 3D centerpiece to isolate WebGL bundle from initial paint
const GlassCenterpiece3D = React.lazy(() =>
  import('@/components/ui/GlassCenterpiece3D').then((m) => ({ default: m.GlassCenterpiece3D }))
);

// Fallback loader for 3D container
const CenterpieceLoader: React.FC = () => (
  <div className="relative w-full h-[380px] sm:h-[460px] md:h-[540px] lg:h-[600px] flex items-center justify-center">
    <div className="w-64 h-64 rounded-full border border-champagne/20 animate-pulse-subtle" />
    <div className="w-48 h-48 rounded-full border border-dashed border-champagne/30 animate-[spin_20s_linear_infinite]" />
  </div>
);

export const Hero: React.FC = () => {
  const scrollToFeatures = () => {
    document.querySelector('#features')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToCTA = () => {
    document.querySelector('#final-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-between pt-28 sm:pt-36 pb-12 px-6 overflow-hidden"
    >
      {/* Background Atmosphere: Soft champagne & muted plum ambient lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] sm:w-[900px] sm:h-[900px] rounded-full bg-champagne/8 blur-[140px] -z-10" />
        <div className="absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-surface-elevated/40 blur-[120px] -z-10" />
        <div className="absolute top-1/2 -left-36 w-[450px] h-[450px] rounded-full bg-surface-plum/50 blur-[130px] -z-10" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full my-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-8">
        {/* Left Column: Editorial Typography & CTAs */}
        <div className="w-full lg:w-1/2 text-center lg:text-left">
          {/* Subtle Studio Kicker */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 mb-6 rounded-full border border-champagne/30 bg-champagne-subtle text-champagne text-xs font-medium tracking-[0.2em] uppercase"
          >
            <Sparkles className="w-3.5 h-3.5 text-champagne" />
            <span>Digital Atelier 2026</span>
          </motion.div>

          {/* Large Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="font-heading text-4xl sm:text-6xl md:text-7xl lg:text-[5.2rem] font-bold tracking-tight text-ivory leading-[1.05] mb-6"
          >
            IMAGINE{' '}
            <span className="font-accent italic font-normal text-gradient-gold block sm:inline">
              BEYOND
            </span>{' '}
            LIMITS.
          </motion.h1>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="text-base sm:text-lg md:text-xl text-ivory-muted font-sans font-light leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10"
          >
            Where imagination meets the extraordinary. Discover a new dimension of digital experiences, visual innovation and interactive technology.
          </motion.p>

          {/* Primary and Secondary CTA Group */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
          >
            <MagneticButton
              size="lg"
              variant="primary"
              isFeatured
              onClick={scrollToCTA}
              className="w-full sm:w-auto shadow-gold-glow-lg"
            >
              <span>Explore Experience</span>
              <ArrowUpRight className="w-4 h-4" />
            </MagneticButton>

            <MagneticButton
              size="lg"
              variant="secondary"
              onClick={scrollToFeatures}
              className="w-full sm:w-auto"
            >
              <span>Discover Pillars</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Column: Immersive Glass-Inspired 3D Centerpiece */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="w-full lg:w-1/2 flex items-center justify-center relative"
        >
          <Suspense fallback={<CenterpieceLoader />}>
            <GlassCenterpiece3D />
          </Suspense>
        </motion.div>
      </div>

      {/* Subtle Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.9, duration: 0.8 }}
        className="relative z-10 flex flex-col items-center justify-center pt-8"
      >
        <button
          onClick={scrollToFeatures}
          className="group flex flex-col items-center gap-2 text-ivory-faint hover:text-champagne transition-colors focus:outline-none"
          aria-label="Scroll down to features"
        >
          <span className="text-[11px] uppercase tracking-[0.25em] font-medium">
            Scroll to Explore
          </span>
          <div className="w-6 h-9 rounded-full border border-white/20 flex items-start justify-center p-1.5 group-hover:border-champagne/50 transition-colors">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ repeat: Infinity, duration: 2, ease: 'easeInOut' }}
              className="w-1 h-2 rounded-full bg-champagne"
            />
          </div>
        </button>
      </motion.div>
    </section>
  );
};
