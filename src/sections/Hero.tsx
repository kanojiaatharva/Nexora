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
  <div className="relative w-full h-[440px] sm:h-[500px] md:h-[560px] lg:h-[620px] flex items-center justify-center">
    <div className="w-56 h-56 rounded-full border border-champagne/20 animate-pulse-subtle" />
    <div className="w-40 h-40 rounded-full border border-dashed border-champagne/30 animate-[spin_20s_linear_infinite]" />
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
      className="relative min-h-[92vh] lg:min-h-screen flex flex-col justify-between pt-28 sm:pt-36 pb-12 px-6 overflow-hidden"
    >
      {/* Background Atmosphere: Soft champagne & muted plum ambient lighting */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[650px] h-[650px] sm:w-[950px] sm:h-[950px] rounded-full bg-champagne/10 blur-[150px]" />
        <div className="absolute -top-28 -right-28 w-[550px] h-[550px] rounded-full bg-surface-elevated/50 blur-[130px]" />
        <div className="absolute top-1/2 -left-40 w-[500px] h-[500px] rounded-full bg-surface-plum/60 blur-[140px]" />
      </div>

      {/* Main Hero Content */}
      <div className="relative z-10 max-w-6xl mx-auto w-full my-auto flex flex-col lg:flex-row items-center justify-between gap-12 lg:gap-10">
        {/* Left Column: Editorial Typography & CTAs */}
        <div className="w-full lg:w-1/2 text-center lg:text-left pt-2 lg:pt-0">
          {/* Subtle Studio Kicker */}
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-6 rounded-full border border-champagne/30 bg-champagne-subtle text-champagne text-xs font-medium tracking-[0.2em] uppercase shadow-glass-sm"
          >
            <Sparkles className="w-3.5 h-3.5 text-champagne" />
            <span>Digital Atelier 2026</span>
          </motion.div>

          {/* Large Three-Line Editorial Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
            className="font-heading text-5xl sm:text-7xl md:text-8xl lg:text-[5.5rem] font-bold tracking-tight text-ivory leading-[0.98] mb-6 sm:mb-8"
          >
            IMAGINE <br />
            <span className="font-accent italic font-normal text-gradient-gold">
              BEYOND
            </span> <br />
            LIMITS.
          </motion.h1>

          {/* Supporting Description with WCAG AAA Contrast */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35, ease: [0.4, 0, 0.2, 1] }}
            className="text-base sm:text-lg md:text-xl text-ivory-muted font-sans font-light leading-relaxed max-w-xl mx-auto lg:mx-0 mb-8 sm:mb-10 text-pretty"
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
              className="w-full sm:w-auto shadow-gold-glow-lg font-semibold px-8 py-4"
            >
              <span>Explore Experience</span>
              <ArrowUpRight className="w-4 h-4 ml-1" />
            </MagneticButton>

            <MagneticButton
              size="lg"
              variant="secondary"
              onClick={scrollToFeatures}
              className="w-full sm:w-auto px-8 py-4"
            >
              <span>Discover Pillars</span>
            </MagneticButton>
          </motion.div>
        </div>

        {/* Right Column: NEXORA QUANTUM CORE (Translucent 3D Holographic Crystal Sphere) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 0.3, ease: [0.4, 0, 0.2, 1] }}
          className="w-full lg:w-1/2 flex items-center justify-center relative min-h-[440px] sm:min-h-[500px] md:min-h-[560px] lg:min-h-[620px] overflow-visible"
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
          className="group flex flex-col items-center gap-2 text-ivory-faint hover:text-champagne transition-colors focus:outline-none cursor-pointer"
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
