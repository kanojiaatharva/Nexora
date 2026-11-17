import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-background/90 backdrop-blur-lg pt-20 pb-28 md:pb-20 px-6">
      {/* Subtle top champagne accent border line */}
      <div className="absolute top-0 left-1/4 right-1/4 h-[1px] bg-gradient-to-r from-transparent via-champagne/40 to-transparent" />

      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 lg:gap-16 mb-16">
          {/* Brand Identity & Mission */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-heading text-2xl sm:text-3xl font-bold tracking-widest text-ivory">
                NEXORA
              </span>
              <span className="w-2 h-2 rounded-full bg-champagne shadow-gold-glow animate-pulse" />
            </div>
            <p className="text-sm sm:text-base text-ivory-muted font-sans font-light max-w-sm leading-relaxed mb-6 text-pretty">
              Where imagination meets the extraordinary. Pioneering a new dimension of digital experiences, visual innovation and spatial engineering.
            </p>
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full glass-panel border border-white/10 text-xs text-ivory font-medium">
              <span className="w-2 h-2 rounded-full bg-status-success shadow-[0_0_8px_rgba(63,175,130,0.8)]" />
              <span>Studio Engine Operational | Node Alpha</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-champagne mb-5">
              Navigation
            </h4>
            <ul className="space-y-3 text-sm text-ivory-muted">
              <li>
                <a href="#hero" className="hover:text-ivory hover:text-champagne transition-colors cursor-pointer">
                  Vision & Identity
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-ivory hover:text-champagne transition-colors cursor-pointer">
                  Three Pillars
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-ivory hover:text-champagne transition-colors cursor-pointer">
                  Curated Perspectives
                </a>
              </li>
              <li>
                <a href="#final-cta" className="hover:text-ivory hover:text-champagne transition-colors cursor-pointer">
                  Initiate Project
                </a>
              </li>
            </ul>
          </div>

          {/* Standards & Philosophy */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-champagne mb-5">
              Architecture
            </h4>
            <ul className="space-y-3 text-sm text-ivory-muted">
              <li>
                <span className="text-ivory/80">Glassmorphism Hierarchy</span>
              </li>
              <li>
                <span className="text-ivory/80">WCAG AA Contrast Verified</span>
              </li>
              <li>
                <span className="text-ivory/80">Procedural 3D Quantum Core</span>
              </li>
              <li>
                <span className="text-ivory/80">Zero Monolithic Bloat</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar with Balanced Proportions & Scroll-To-Top */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-5 text-xs text-ivory-faint">
          <div>
            © {new Date().getFullYear()} NEXORA Experience Studio. All rights reserved. Editorial digital atelier.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-4 py-2 rounded-full glass-panel-elevated border border-white/15 text-ivory-muted hover:text-champagne hover:border-champagne/40 transition-all focus:outline-none cursor-pointer shadow-glass-sm"
            aria-label="Scroll back to top of page"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};
