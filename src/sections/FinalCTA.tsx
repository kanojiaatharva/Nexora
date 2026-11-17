import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, CheckCircle2, X } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { GlassCard } from '@/components/ui/GlassCard';

export const FinalCTA: React.FC = () => {
  const [modalOpen, setModalOpen] = useState(false);
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        setModalOpen(false);
        setEmail('');
      }, 2500);
    }
  };

  return (
    <section
      id="final-cta"
      className="relative py-32 sm:py-44 px-6 overflow-hidden flex items-center justify-center"
    >
      {/* Sophisticated atmospheric background illumination */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] sm:w-[950px] sm:h-[950px] rounded-full bg-champagne/10 blur-[150px]" />
        <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] rounded-full bg-surface-elevated/60 blur-[130px]" />
      </div>

      <div className="max-w-4xl mx-auto w-full text-center relative z-10">
        <GlassCard
          variant="accent"
          interactive={false}
          className="p-10 sm:p-16 md:p-20 relative overflow-hidden border-champagne/35 shadow-glass-lg"
        >
          {/* Subtle floating gold particle badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 px-4 py-1.5 mb-8 rounded-full border border-champagne/30 bg-champagne-subtle text-champagne text-xs font-medium tracking-[0.2em] uppercase"
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Gateway to the Infinite</span>
          </motion.div>

          {/* Master Headline */}
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-heading text-3xl sm:text-5xl md:text-6xl font-bold tracking-tight text-ivory leading-[1.1] mb-6 max-w-3xl mx-auto"
          >
            YOUR NEXT EXPERIENCE{' '}
            <span className="font-accent italic font-normal text-gradient-gold block sm:inline">
              STARTS HERE.
            </span>
          </motion.h2>

          {/* Supporting Copy */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="text-base sm:text-xl text-ivory-muted font-sans font-light leading-relaxed max-w-xl mx-auto mb-10"
          >
            Step beyond the ordinary. Explore what's possible. Join leading creators and institutions redefining digital excellence.
          </motion.p>

          {/* Action Trigger */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto"
          >
            <MagneticButton
              size="lg"
              variant="primary"
              isFeatured
              onClick={() => setModalOpen(true)}
              className="w-full sm:w-auto shadow-gold-glow-lg text-base px-10 py-4"
            >
              <span>Initiate Consultation</span>
              <ArrowRight className="w-4 h-4" />
            </MagneticButton>
          </motion.div>
        </GlassCard>
      </div>

      {/* Accessible Consultation Inquiry Glass Modal */}
      <AnimatePresence>
        {modalOpen && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-background/80 backdrop-blur-md"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 15 }}
              className="relative w-full max-w-md p-8 sm:p-10 rounded-card glass-panel-elevated border border-champagne/40 shadow-glass-lg bg-surface/95"
            >
              {/* Close Button */}
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="absolute top-5 right-5 p-2 rounded-full text-ivory-muted hover:text-ivory hover:bg-white/10 transition-colors"
                aria-label="Close dialog"
              >
                <X className="w-5 h-5" />
              </button>

              {!submitted ? (
                <>
                  <div className="flex items-center gap-2 mb-3">
                    <span className="w-2 h-2 rounded-full bg-champagne animate-pulse" />
                    <span className="text-xs uppercase tracking-[0.2em] font-semibold text-champagne">
                      Private Inquiry
                    </span>
                  </div>

                  <h3
                    id="modal-title"
                    className="font-heading text-2xl font-bold text-ivory mb-2"
                  >
                    Experience Nexora
                  </h3>

                  <p className="text-sm text-ivory-muted mb-6 leading-relaxed">
                    Enter your professional email to receive our curated architectural monograph and private access token.
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                      <label
                        htmlFor="inquiry-email"
                        className="block text-xs uppercase tracking-wider text-ivory-muted font-medium mb-1.5"
                      >
                        Institutional or Studio Email
                      </label>
                      <input
                        id="inquiry-email"
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="curator@studio.com"
                        className="w-full px-4 py-3 rounded-button bg-white/[0.05] border border-white/15 text-ivory placeholder-ivory-faint text-sm focus:border-champagne focus:ring-2 focus:ring-champagne/20 focus:outline-none transition-colors"
                      />
                    </div>

                    <MagneticButton
                      type="submit"
                      variant="primary"
                      size="md"
                      className="w-full shadow-gold-glow"
                    >
                      <span>Request Access Monograph</span>
                      <ArrowRight className="w-4 h-4" />
                    </MagneticButton>
                  </form>
                </>
              ) : (
                <div className="py-8 text-center flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-champagne-subtle border border-champagne/40 flex items-center justify-center text-champagne mb-4 shadow-gold-glow">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading text-2xl font-bold text-ivory mb-2">
                    Request Received
                  </h3>
                  <p className="text-sm text-ivory-muted max-w-xs">
                    Your monograph and private studio token are being dispatched to {email}.
                  </p>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
};
