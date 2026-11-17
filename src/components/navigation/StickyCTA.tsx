import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';

export const StickyCTA: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      // Appears after hero section is scrolled past (approx 450px)
      // and hides when reaching the final CTA section to avoid redundancy
      const scrollPos = window.scrollY;
      const finalCta = document.getElementById('final-cta');
      let nearBottom = false;

      if (finalCta) {
        const rect = finalCta.getBoundingClientRect();
        nearBottom = rect.top < window.innerHeight * 0.75;
      }

      setIsVisible(scrollPos > 450 && !nearBottom);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToFinal = () => {
    document.getElementById('final-cta')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <>
          {/* Desktop Floating Capsule (Bottom-Right) */}
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.25, ease: [0.4, 0, 0.2, 1] }}
            className="hidden md:flex fixed bottom-8 right-8 z-40 items-center gap-3.5 p-2 pl-4 rounded-full glass-panel-elevated border border-champagne/40 shadow-glass-lg backdrop-blur-heavy bg-surface/95"
          >
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-champagne animate-pulse shadow-gold-glow" />
              <span className="text-xs font-semibold tracking-wider text-ivory uppercase">
                Step Beyond
              </span>
            </div>

            <MagneticButton
              size="sm"
              variant="primary"
              onClick={scrollToFinal}
              className="rounded-full shadow-gold-glow py-2 px-5 font-semibold"
            >
              <span>Explore Nexora</span>
              <ArrowRight className="w-3.5 h-3.5 ml-0.5" />
            </MagneticButton>
          </motion.div>

          {/* Mobile Full-Width Bottom Bar (Respects Safe Area) */}
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 40 }}
            transition={{ duration: 0.2 }}
            className="md:hidden fixed bottom-0 left-0 right-0 z-40 p-3 pt-2.5 pb-[max(0.75rem,env(safe-area-inset-bottom))] glass-panel-elevated border-t border-champagne/20 shadow-glass-lg bg-surface/95 backdrop-blur-heavy"
          >
            <MagneticButton
              size="md"
              variant="primary"
              onClick={scrollToFinal}
              className="w-full min-h-[48px] rounded-xl flex items-center justify-center gap-2 font-semibold shadow-gold-glow"
            >
              <Sparkles className="w-4 h-4 text-background" />
              <span>Explore The Experience</span>
              <ArrowRight className="w-4 h-4 text-background" />
            </MagneticButton>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
};
