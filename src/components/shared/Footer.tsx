import React from 'react';
import { ArrowUp } from 'lucide-react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-white/10 bg-background/80 backdrop-blur-md pt-16 pb-24 md:pb-16 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
          {/* Brand Identity */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <span className="font-heading text-2xl font-bold tracking-widest text-ivory">
                NEXORA
              </span>
              <span className="w-1.5 h-1.5 rounded-full bg-champagne" />
            </div>
            <p className="text-sm text-ivory-muted font-sans font-light max-w-sm leading-relaxed mb-6">
              Where imagination meets the extraordinary. Pioneering a new dimension of digital experiences, visual innovation and spatial engineering.
            </p>
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-white/10 text-xs text-ivory-muted">
              <span className="w-2 h-2 rounded-full bg-status-success shadow-[0_0_8px_rgba(63,175,130,0.6)]" />
              <span>Studio Engine Operational</span>
            </div>
          </div>

          {/* Navigation Links */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-champagne mb-4">
              Navigation
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory-muted">
              <li>
                <a href="#hero" className="hover:text-ivory transition-colors">
                  Vision & Identity
                </a>
              </li>
              <li>
                <a href="#features" className="hover:text-ivory transition-colors">
                  Three Pillars
                </a>
              </li>
              <li>
                <a href="#testimonials" className="hover:text-ivory transition-colors">
                  Curated Perspectives
                </a>
              </li>
              <li>
                <a href="#final-cta" className="hover:text-ivory transition-colors">
                  Initiate Project
                </a>
              </li>
            </ul>
          </div>

          {/* Creative Philosophy */}
          <div>
            <h4 className="text-xs uppercase tracking-[0.2em] font-semibold text-champagne mb-4">
              Standards
            </h4>
            <ul className="space-y-2.5 text-sm text-ivory-muted">
              <li>
                <span className="text-ivory/80">Glassmorphism Hierarchy</span>
              </li>
              <li>
                <span className="text-ivory/80">WCAG AA Contrast Verified</span>
              </li>
              <li>
                <span className="text-ivory/80">Procedural 3D Shaders</span>
              </li>
              <li>
                <span className="text-ivory/80">Zero Monolithic Bloat</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar & Scroll-To-Top */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory-faint">
          <div>
            © {new Date().getFullYear()} NEXORA Experience Studio. All rights reserved.
          </div>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel border border-white/10 text-ivory-muted hover:text-champagne transition-colors focus:outline-none"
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
