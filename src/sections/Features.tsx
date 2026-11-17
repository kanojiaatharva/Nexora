import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Cpu, Compass, ArrowRight } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface FeatureItem {
  id: string;
  pillar: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  illustration: React.ReactNode;
}

export const Features: React.FC = () => {
  const features: FeatureItem[] = [
    {
      id: 'immersive',
      pillar: 'Pillar 01',
      title: 'IMMERSIVE EXPERIENCES',
      description:
        'Explore interfaces that combine visual depth, motion and interaction. Moving beyond flat planes into layered spatial dimensionality and physical light refraction.',
      icon: <Layers className="w-5 h-5 text-champagne" />,
      illustration: (
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden [perspective:800px]">
          {/* Ambient champagne glow behind planes */}
          <div className="absolute w-32 h-32 rounded-full bg-champagne/15 blur-2xl" />

          {/* Layer 3 (Deepest Glass Sheet) */}
          <div className="absolute w-40 h-28 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md shadow-glass-sm transform -rotate-12 translate-y-3 -translate-x-3 transition-transform duration-500 group-hover:-translate-y-2 group-hover:-rotate-16" />

          {/* Layer 2 (Middle Glass Sheet with Champagne Edge) */}
          <div className="absolute w-40 h-28 rounded-2xl bg-surface-elevated/75 border border-champagne/30 backdrop-blur-lg shadow-glass-md transform rotate-3 translate-y-0 translate-x-1 transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105">
            {/* Subtle inner grid lines */}
            <div className="w-full h-full p-3 flex flex-col justify-between opacity-60">
              <div className="flex justify-between items-center">
                <span className="w-2 h-2 rounded-full bg-champagne/60" />
                <span className="w-12 h-0.5 bg-champagne/20 rounded-full" />
              </div>
              <div className="w-20 h-0.5 bg-white/10 rounded-full" />
            </div>
          </div>

          {/* Layer 1 (Foreground Frosted Crystal Plane) */}
          <div className="relative z-10 w-36 h-24 rounded-2xl glass-panel-accent border border-champagne/50 shadow-gold-glow flex items-center justify-center transform -rotate-3 transition-transform duration-500 group-hover:rotate-0 group-hover:translate-y-[-4px]">
            <Layers className="w-9 h-9 text-champagne transition-transform duration-300 group-hover:scale-110 drop-shadow-[0_0_12px_rgba(198,163,106,0.5)]" />
          </div>

          {/* Soft champagne edge reflection line */}
          <div className="absolute bottom-4 w-32 h-[1px] bg-gradient-to-r from-transparent via-champagne/40 to-transparent" />
        </div>
      ),
    },
    {
      id: 'technology',
      pillar: 'Pillar 02',
      title: 'CREATIVE TECHNOLOGY',
      description:
        'Experience the intersection of design, technology and imagination. High-performance shader computing, sub-frame fluid physics and tactile responses.',
      icon: <Cpu className="w-5 h-5 text-champagne" />,
      illustration: (
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
          {/* Luminous computational core glow */}
          <div className="absolute w-36 h-36 rounded-full bg-champagne/20 blur-2xl animate-pulse-subtle" />

          {/* Outer radial energy ring with pulse */}
          <div className="absolute w-36 h-36 rounded-full border border-champagne/25 animate-[spin_18s_linear_infinite]" />

          {/* Secondary rotating geometric lattice */}
          <div className="absolute w-28 h-28 rounded-2xl border border-dashed border-white/20 rotate-45 transition-transform duration-700 group-hover:rotate-90" />

          {/* Geometric constellation nodes */}
          <div className="absolute w-44 h-44 pointer-events-none">
            <span className="absolute top-3 left-6 w-1.5 h-1.5 rounded-full bg-champagne shadow-gold-glow" />
            <span className="absolute bottom-4 right-8 w-1.5 h-1.5 rounded-full bg-champagne-light shadow-gold-glow" />
            <span className="absolute top-8 right-6 w-1 h-1 rounded-full bg-white/40" />
            <span className="absolute bottom-6 left-10 w-1 h-1 rounded-full bg-white/40" />
            {/* Fine connecting circuit lines */}
            <svg className="w-full h-full opacity-30 stroke-champagne" fill="none">
              <line x1="28" y1="16" x2="88" y2="88" strokeWidth="0.75" strokeDasharray="3 3" />
              <line x1="88" y1="88" x2="148" y2="148" strokeWidth="0.75" />
            </svg>
          </div>

          {/* Core Central Illuminated Diamond Prism */}
          <div className="relative z-10 w-18 h-18 sm:w-20 sm:h-20 rounded-2xl glass-panel-accent border border-champagne/60 flex items-center justify-center shadow-gold-glow transition-transform duration-500 group-hover:scale-110">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-champagne via-champagne-light to-surface-elevated flex items-center justify-center shadow-[0_0_15px_rgba(198,163,106,0.6)]">
              <Cpu className="w-6 h-6 text-background" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: 'futures',
      pillar: 'Pillar 03',
      title: 'INTERACTIVE FUTURES',
      description:
        'Discover responsive digital environments built around meaningful interactions. Dynamic tactile feedback, sensory depth and fluid spatial navigation.',
      icon: <Compass className="w-5 h-5 text-champagne" />,
      illustration: (
        <div className="relative w-full h-full flex items-center justify-center overflow-hidden">
          {/* Ambient depth background */}
          <div className="absolute w-36 h-36 rounded-full bg-surface-elevated/80 blur-xl" />

          {/* Three Concentric Spatial Rings */}
          <div className="absolute w-40 h-40 rounded-full border border-white/10 group-hover:scale-105 transition-transform duration-500" />
          <div className="absolute w-32 h-32 rounded-full border border-champagne/30 animate-[spin_14s_linear_infinite]" />
          <div className="absolute w-22 h-22 rounded-full border border-dashed border-champagne/45 animate-[spin_10s_linear_infinite_reverse]" />

          {/* Crosshair Navigation Reticles */}
          <div className="absolute w-44 h-[1px] bg-gradient-to-r from-transparent via-white/15 to-transparent" />
          <div className="absolute h-44 w-[1px] bg-gradient-to-b from-transparent via-white/15 to-transparent" />

          {/* Orbiting Satellite Node */}
          <div className="absolute w-3.5 h-3.5 rounded-full bg-champagne shadow-gold-glow animate-[spin_6s_linear_infinite] origin-[64px_64px]" />

          {/* Controlled Glowing Centerpiece Focal Point */}
          <div className="relative z-10 w-16 h-16 rounded-full glass-panel-elevated border border-champagne/60 flex items-center justify-center shadow-glass-md transition-transform duration-500 group-hover:scale-110">
            <Compass className="w-7 h-7 text-champagne transition-transform duration-500 group-hover:rotate-90 drop-shadow-[0_0_8px_rgba(198,163,106,0.4)]" />
          </div>
        </div>
      ),
    },
  ];

  return (
    <section id="features" className="relative py-28 sm:py-36 px-6 overflow-hidden">
      {/* Background subtle atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[700px] h-[700px] rounded-full bg-surface-plum/35 blur-[160px]" />
        <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] rounded-full bg-champagne/5 blur-[140px]" />
      </div>

      <div className="max-w-6xl mx-auto">
        <SectionHeading
          kicker="Architecture & Pillars"
          title="ENGINEERED WITH"
          italicWord="Distinction"
          subtitle="Three foundational disciplines converge to forge an unparalleled digital landscape, uniting luxury design with cutting-edge visual computation."
        />

        {/* Exactly Three-Column Grid on Desktop, 2 on Tablet, 1 on Mobile */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 items-stretch">
          {features.map((feature, index) => (
            <motion.div
              key={feature.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{
                duration: 0.6,
                delay: index * 0.15,
                ease: [0.4, 0, 0.2, 1],
              }}
              className="h-full group"
            >
              {/* Feature Card using the exact CSS specification */}
              <div className="feature-card h-full p-8 sm:p-9 flex flex-col justify-between rounded-card cursor-pointer group">
                <div>
                  {/* Visual Illustration Showcase Container */}
                  <div className="h-52 w-full mb-8 rounded-2xl glass-panel relative overflow-hidden flex items-center justify-center bg-surface-elevated/50 border border-white/5">
                    {feature.illustration}
                  </div>

                  {/* Header & Pillar Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs uppercase tracking-[0.2em] font-semibold text-champagne">
                      {feature.pillar}
                    </span>
                    <div className="p-2 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-champagne/30 transition-colors">
                      {feature.icon}
                    </div>
                  </div>

                  {/* Title in Playfair Display */}
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-ivory tracking-tight mb-4 group-hover:text-champagne transition-colors duration-200">
                    {feature.title}
                  </h3>

                  {/* Description in Montserrat with WCAG AA readability */}
                  <p className="text-sm sm:text-base text-ivory-muted font-sans font-light leading-relaxed mb-8">
                    {feature.description}
                  </p>
                </div>

                {/* Interaction Indicator */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs tracking-wider uppercase font-medium text-champagne/80 group-hover:text-champagne transition-colors">
                  <span>Explore Dimensionality</span>
                  <ArrowRight className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1.5" />
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
