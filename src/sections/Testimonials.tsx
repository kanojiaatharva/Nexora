import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Info } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';

interface Testimonial {
  id: number;
  quote: string;
  name: string;
  role: string;
  organization: string;
  initials: string;
}

const SAMPLE_TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    quote:
      'NEXORA balances sensory luxury with high-performance computation in a way few digital environments dare to attempt. The glassmorphic depth transforms passive browsing into an unforgettable spatial journey.',
    name: 'Elena Vance',
    role: 'Spatial Interface Director (Sample Perspective)',
    organization: 'Lumina Research Studio',
    initials: 'EV',
  },
  {
    id: 2,
    quote:
      'The subtle champagne illumination, restrained depth hierarchy, and fluid tactile springs set a new benchmark for luxury web engineering. A true masterclass in digital elegance.',
    name: 'Marcus Thorne',
    role: 'Design Systems Architect (Sample Perspective)',
    organization: 'Atelier Horizons',
    initials: 'MT',
  },
  {
    id: 3,
    quote:
      'Harmonizing procedural 3D shaders with WCAG AA accessibility standards demonstrates that bold visual innovation does not need to compromise engineering rigor or inclusivity.',
    name: 'Aria Sterling',
    role: 'Principal Creative Technologist (Sample Perspective)',
    organization: 'Apex Interactive Collective',
    initials: 'AS',
  },
];

export const Testimonials: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState<number>(0);

  const prevSlide = () => {
    setDirection(-1);
    setCurrentIndex((prev) => (prev === 0 ? SAMPLE_TESTIMONIALS.length - 1 : prev - 1));
  };

  const nextSlide = () => {
    setDirection(1);
    setCurrentIndex((prev) => (prev === SAMPLE_TESTIMONIALS.length - 1 ? 0 : prev + 1));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'ArrowLeft') {
      prevSlide();
    } else if (e.key === 'ArrowRight') {
      nextSlide();
    }
  };

  const current = SAMPLE_TESTIMONIALS[currentIndex];

  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 40 : -40,
      opacity: 0,
      scale: 0.98,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 40 : -40,
      opacity: 0,
      scale: 0.98,
    }),
  };

  return (
    <section
      id="testimonials"
      className="relative py-28 sm:py-36 px-6 overflow-hidden focus:outline-none"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Curated Perspectives Carousel (Navigate using Arrow Keys or Buttons)"
    >
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[650px] h-[650px] rounded-full bg-champagne/8 blur-[150px]" />
        <div className="absolute top-1/3 left-1/4 w-[450px] h-[450px] rounded-full bg-surface-plum/40 blur-[130px]" />
      </div>

      <div className="max-w-4xl mx-auto">
        <SectionHeading
          kicker="Social Proof"
          title="CURATED"
          italicWord="Perspectives"
          subtitle="Reflections on spatial interfaces, luxury aesthetics and next-generation interactive digital architecture."
        />

        {/* Clear Sample Content Disclosure */}
        <div className="flex items-center justify-center gap-2 mb-8 text-xs text-ivory-faint bg-white/[0.03] border border-white/10 rounded-full px-4 py-1.5 w-fit mx-auto shadow-glass-sm">
          <Info className="w-3.5 h-3.5 text-champagne" />
          <span>Curated Sample Perspectives — Verified Client Endorsements In Review</span>
        </div>

        {/* Carousel Frosted-Glass Container */}
        <div className="relative">
          <div className="glass-panel-elevated p-8 sm:p-12 md:p-16 border border-white/15 shadow-glass-lg relative overflow-hidden rounded-card">
            {/* Elegant Background Watermark Quote */}
            <Quote className="absolute -top-6 -right-6 w-36 h-36 sm:w-48 sm:h-48 text-champagne/[0.04] pointer-events-none" />

            {/* Subtle Top Accent Illumination Bar */}
            <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-champagne/40 to-transparent" />

            <div className="min-h-[240px] sm:min-h-[190px] flex items-center justify-center">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={current.id}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
                  drag="x"
                  dragConstraints={{ left: 0, right: 0 }}
                  dragElastic={0.25}
                  onDragEnd={(_, info) => {
                    if (info.offset.x > 70) prevSlide();
                    else if (info.offset.x < -70) nextSlide();
                  }}
                  className="w-full text-center sm:text-left flex flex-col justify-between"
                >
                  {/* Decorative Opening Quote Icon */}
                  <div className="mb-4 flex justify-center sm:justify-start">
                    <div className="w-8 h-8 rounded-full bg-champagne-subtle border border-champagne/30 flex items-center justify-center text-champagne">
                      <Quote className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Larger Deliberate Editorial Quote Typography */}
                  <blockquote className="font-heading text-xl sm:text-2xl md:text-3xl text-ivory font-normal leading-relaxed italic mb-8 sm:mb-10 text-pretty">
                    "{current.quote}"
                  </blockquote>

                  {/* Refined Avatar & Identity Hierarchy */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 border-t border-white/10">
                    {/* Illuminated Avatar Badge */}
                    <div className="relative">
                      <div className="w-14 h-14 rounded-full glass-panel-accent border border-champagne/50 flex items-center justify-center text-champagne font-heading font-bold text-base shadow-gold-glow">
                        {current.initials}
                      </div>
                      <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 rounded-full bg-champagne border-2 border-surface shadow-gold-glow" />
                    </div>

                    <div className="text-center sm:text-left">
                      <div className="font-heading text-base sm:text-lg font-bold text-ivory tracking-tight">
                        {current.name}
                      </div>
                      <div className="text-xs sm:text-sm text-champagne font-medium tracking-wide">
                        {current.role}
                      </div>
                      <div className="text-xs text-ivory-faint mt-0.5">
                        {current.organization}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Navigation Controls */}
            <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between">
              {/* Sophisticated Pagination Pill Indicators */}
              <div
                className="flex items-center gap-2.5"
                role="tablist"
                aria-label="Testimonial slide navigation"
              >
                {SAMPLE_TESTIMONIALS.map((t, idx) => (
                  <button
                    key={t.id}
                    onClick={() => {
                      setDirection(idx > currentIndex ? 1 : -1);
                      setCurrentIndex(idx);
                    }}
                    className={`h-2 rounded-full transition-all duration-300 focus:outline-none ${
                      idx === currentIndex
                        ? 'w-10 bg-gradient-to-r from-champagne to-champagne-light shadow-gold-glow'
                        : 'w-2.5 bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Go to perspective slide ${idx + 1}`}
                    aria-selected={idx === currentIndex}
                    role="tab"
                  />
                ))}
              </div>

              {/* Premium Circular Navigation Buttons (48x48px for tactile accessibility) */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="w-12 h-12 rounded-full glass-panel-elevated border border-white/20 text-ivory hover:text-champagne hover:border-champagne/60 hover:shadow-gold-glow hover:bg-white/[0.08] flex items-center justify-center transition-all duration-200 focus:outline-none cursor-pointer"
                  aria-label="Previous perspective"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="w-12 h-12 rounded-full glass-panel-elevated border border-white/20 text-ivory hover:text-champagne hover:border-champagne/60 hover:shadow-gold-glow hover:bg-white/[0.08] flex items-center justify-center transition-all duration-200 focus:outline-none cursor-pointer"
                  aria-label="Next perspective"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
