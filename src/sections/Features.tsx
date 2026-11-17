import React from 'react';
import { motion } from 'framer-motion';
import { Layers, Cpu, Compass, ArrowRight } from 'lucide-react';
import { GlassCard } from '@/components/ui/GlassCard';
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
        'Explore interfaces that combine visual depth, motion and interaction. Moving beyond flat planes into layered spatial dimensionality.',
      icon: <Layers className="w-5 h-5 text-champagne" />,
      illustration: (
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Layered concentric glass planes */}
          <div className="absolute w-36 h-24 rounded-2xl bg-white/[0.04] border border-white/15 backdrop-blur-md -rotate-6 transform transition-transform duration-500 group-hover:-rotate-12 group-hover:-translate-y-2 shadow-glass-sm" />
          <div className="absolute w-36 h-24 rounded-2xl bg-surface-elevated/80 border border-champagne/30 backdrop-blur-md rotate-3 transform transition-transform duration-500 group-hover:rotate-6 group-hover:scale-105 shadow-glass-md flex items-center justify-center">
            <Layers className="w-8 h-8 text-champagne/80 transition-transform duration-300 group-hover:scale-110" />
          </div>
          <div className="absolute -bottom-2 w-28 h-2 rounded-full bg-champagne/20 blur-md group-hover:bg-champagne/40 transition-colors" />
        </div>
      ),
    },
    {
      id: 'technology',
      pillar: 'Pillar 02',
      title: 'CREATIVE TECHNOLOGY',
      description:
        'Experience the intersection of design, technology and imagination. High-performance shader computing and sub-frame fluid physics.',
      icon: <Cpu className="w-5 h-5 text-champagne" />,
      illustration: (
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Geometric holographic prism & circuit lattice */}
          <div className="absolute w-28 h-28 rounded-full border border-champagne/30 animate-[spin_12s_linear_infinite]" />
          <div className="absolute w-20 h-20 rounded-2xl border border-dashed border-white/20 rotate-45 group-hover:rotate-90 transition-transform duration-700" />
          <div className="relative z-10 w-16 h-16 rounded-xl glass-panel-accent flex items-center justify-center shadow-gold-glow">
            <Cpu className="w-7 h-7 text-champagne transition-transform duration-300 group-hover:scale-110" />
          </div>
          <div className="absolute w-40 h-40 bg-champagne/10 rounded-full blur-2xl" />
        </div>
      ),
    },
    {
      id: 'futures',
      pillar: 'Pillar 03',
      title: 'INTERACTIVE FUTURES',
      description:
        'Discover responsive digital environments built around meaningful interactions. Tactile spring gestures that delight every touch.',
      icon: <Compass className="w-5 h-5 text-champagne" />,
      illustration: (
        <div className="relative w-full h-full flex items-center justify-center">
          {/* Responsive orbital wave nodes */}
          <div className="absolute w-32 h-32 rounded-full border border-white/10 group-hover:scale-110 transition-transform duration-500" />
          <div className="absolute w-24 h-24 rounded-full border border-champagne/25 animate-pulse" />
          <div className="relative z-10 w-14 h-14 rounded-full glass-panel-elevated border border-champagne/40 flex items-center justify-center shadow-glass-md">
            <Compass className="w-6 h-6 text-champagne transition-transform duration-500 group-hover:rotate-45" />
          </div>
          {/* Orbiting satellite node */}
          <div className="absolute w-3 h-3 rounded-full bg-champagne shadow-gold-glow animate-[spin_8s_linear_infinite] origin-[60px_60px]" />
        </div>
      ),
    },
  ];

  return (
    <section id="features" className="relative py-28 sm:py-36 px-6 overflow-hidden">
      {/* Background subtle atmosphere */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/3 -translate-y-1/2 w-[650px] h-[650px] rounded-full bg-surface-plum/40 blur-[150px]" />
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
              <GlassCard
                variant="default"
                className="h-full p-8 flex flex-col justify-between border-white/10 group-hover:border-champagne/35 transition-all duration-300"
              >
                <div>
                  {/* Visual Illustration Showcase Container */}
                  <div className="h-48 w-full mb-8 rounded-2xl glass-panel relative overflow-hidden flex items-center justify-center bg-surface-elevated/40 border border-white/5">
                    {feature.illustration}
                  </div>

                  {/* Header & Pillar Badge */}
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs uppercase tracking-[0.2em] font-semibold text-champagne">
                      {feature.pillar}
                    </span>
                    <div className="p-2 rounded-xl bg-white/[0.03] border border-white/10">
                      {feature.icon}
                    </div>
                  </div>

                  {/* Title */}
                  <h3 className="font-heading text-xl sm:text-2xl font-bold text-ivory tracking-tight mb-4 group-hover:text-champagne transition-colors">
                    {feature.title}
                  </h3>

                  {/* Description */}
                  <p className="text-sm sm:text-base text-ivory-muted font-sans font-light leading-relaxed mb-8">
                    {feature.description}
                  </p>
                </div>

                {/* Interaction Indicator */}
                <div className="pt-4 border-t border-white/5 flex items-center justify-between text-xs tracking-wider uppercase font-medium text-champagne/80 group-hover:text-champagne transition-colors">
                  <span>Explore Dimensionality</span>
                  <ArrowRight className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </GlassCard>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
