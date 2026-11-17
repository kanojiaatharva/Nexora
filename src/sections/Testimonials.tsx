import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote, Info } from 'lucide-react';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { GlassCard } from '@/components/ui/GlassCard';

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
      x: dir > 0 ? 50 : -50,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (dir: number) => ({
      x: dir < 0 ? 50 : -50,
      opacity: 0,
    }),
  };

  return (
    <section
      id="testimonials"
      className="relative py-28 sm:py-36 px-6 overflow-hidden"
      onKeyDown={handleKeyDown}
      tabIndex={0}
      aria-label="Testimonial Carousel (Use Left and Right arrow keys to navigate)"
    >
      {/* Background ambient lighting */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-champagne/6 blur-[140px]" />
      </div>

      <div className="max-w-4xl mx-auto">
        <SectionHeading
          kicker="Social Proof"
          title="CURATED"
          italicWord="Perspectives"
          subtitle="Reflections on spatial interfaces, luxury aesthetics and next-generation interactive digital architecture."
        />

        {/* Clear Sample Content Disclosure */}
        <div className="flex items-center justify-center gap-2 mb-8 text-xs text-ivory-faint bg-white/[0.02] border border-white/5 rounded-full px-4 py-1.5 w-fit mx-auto">
          <Info className="w-3.5 h-3.5 text-champagne" />
          <span>Curated Sample Perspectives — Verified Client Endorsements In Review</span>
        </div>

        {/* Carousel Glass Container */}
        <div className="relative">
          <GlassCard
            variant="elevated"
            interactive={false}
            className="p-8 sm:p-12 md:p-16 border-white/15 shadow-glass-lg relative overflow-hidden"
          >
            {/* Background luxury watermark quote */}
            <Quote className="absolute -top-4 -right-4 w-32 h-32 sm:w-44 sm:h-44 text-white/[0.02] pointer-events-none" />

            <div className="min-h-[220px] sm:min-h-[180px] flex items-center justify-center">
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
                  dragElastic={0.2}
                  onDragEnd={(_, info) => {
                    if (info.offset.x > 80) prevSlide();
                    else if (info.offset.x < -80) nextSlide();
                  }}
                  className="w-full text-center sm:text-left flex flex-col justify-between"
                >
                  {/* Editorial Quote */}
                  <blockquote className="font-heading text-lg sm:text-xl md:text-2xl text-ivory font-normal leading-relaxed italic mb-8 sm:mb-10">
                    "{current.quote}"
                  </blockquote>

                  {/* Profile Metadata */}
                  <div className="flex flex-col sm:flex-row items-center gap-4 pt-6 border-t border-white/10">
                    {/* Avatar Monogram */}
                    <div className="w-12 h-12 rounded-full glass-panel-accent border border-champagne/40 flex items-center justify-center text-champagne font-heading font-bold text-sm shadow-gold-glow">
                      {current.initials}
                    </div>

                    <div className="text-center sm:text-left">
                      <div className="font-heading text-base sm:text-lg font-bold text-ivory">
                        {current.name}
                      </div>
                      <div className="text-xs sm:text-sm text-champagne font-medium">
                        {current.role}
                      </div>
                      <div className="text-xs text-ivory-faint">
                        {current.organization}
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* Carousel Navigation Controls */}
            <div className="mt-10 pt-6 border-t border-white/5 flex items-center justify-between">
              {/* Pagination Dots */}
              <div
                className="flex items-center gap-2.5"
                role="tablist"
                aria-label="Testimonial pagination"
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
                        ? 'w-8 bg-champagne shadow-gold-glow'
                        : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Go to slide ${idx + 1}`}
                    aria-selected={idx === currentIndex}
                    role="tab"
                  />
                ))}
              </div>

              {/* Prev / Next Buttons */}
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={prevSlide}
                  className="w-11 h-11 rounded-full glass-panel border border-white/15 text-ivory hover:text-champagne hover:border-champagne/50 hover:bg-white/[0.08] flex items-center justify-center transition-all duration-200 focus:outline-none"
                  aria-label="Previous testimonial"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  type="button"
                  onClick={nextSlide}
                  className="w-11 h-11 rounded-full glass-panel border border-white/15 text-ivory hover:text-champagne hover:border-champagne/50 hover:bg-white/[0.08] flex items-center justify-center transition-all duration-200 focus:outline-none"
                  aria-label="Next testimonial"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>
            </div>
          </GlassCard>
        </div>
      </div>
    </section>
  );
};
