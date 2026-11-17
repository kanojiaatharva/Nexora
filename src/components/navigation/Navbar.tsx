import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Vision', href: '#hero' },
  { label: 'Features', href: '#features' },
  { label: 'Curation', href: '#testimonials' },
  { label: 'Experience', href: '#final-cta' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 px-4 sm:px-6 pt-4 sm:pt-6 pointer-events-none">
      <nav
        aria-label="Main Navigation"
        className={cn(
          'mx-auto max-w-5xl pointer-events-auto rounded-full transition-all duration-300',
          'flex items-center justify-between px-5 py-3 sm:px-6 sm:py-3.5',
          isScrolled
            ? 'glass-panel-elevated shadow-glass-md border-white/15 bg-surface/85'
            : 'bg-surface/50 backdrop-blur-md border border-white/10'
        )}
      >
        {/* Brand Logo */}
        <a
          href="#hero"
          onClick={(e) => scrollToSection(e, '#hero')}
          className="group flex items-center gap-1.5 focus:outline-none"
          aria-label="NEXORA Home"
        >
          <span className="font-heading text-xl sm:text-2xl font-bold tracking-widest text-ivory transition-colors group-hover:text-champagne">
            NEXORA
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-champagne shadow-gold-glow animate-pulse" />
        </a>

        {/* Desktop Navigation Links */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={(e) => scrollToSection(e, item.href)}
              className="text-xs uppercase tracking-[0.2em] font-medium text-ivory-muted hover:text-champagne transition-colors duration-200 relative py-1"
            >
              {item.label}
            </a>
          ))}
        </div>

        {/* Desktop CTA Button */}
        <div className="hidden md:flex items-center gap-3">
          <MagneticButton
            size="sm"
            variant="primary"
            onClick={() => {
              const target = document.querySelector('#final-cta');
              target?.scrollIntoView({ behavior: 'smooth' });
            }}
          >
            <span>Explore</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>

        {/* Mobile Menu Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-ivory-muted hover:text-ivory focus:outline-none rounded-lg"
          aria-expanded={mobileMenuOpen}
          aria-label="Toggle navigation menu"
        >
          {mobileMenuOpen ? <X className="w-5 h-5 text-champagne" /> : <Menu className="w-5 h-5" />}
        </button>
      </nav>

      {/* Mobile Slide-Down Glass Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -10, scale: 0.98 }}
            transition={{ duration: 0.2 }}
            className="md:hidden pointer-events-auto mt-2 mx-auto max-w-sm rounded-2xl glass-panel-elevated p-6 border border-white/15 shadow-glass-lg"
          >
            <div className="flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className="text-sm font-medium tracking-wider text-ivory hover:text-champagne py-2 border-b border-white/5 transition-colors"
                >
                  {item.label}
                </a>
              ))}
              <div className="pt-2">
                <MagneticButton
                  size="md"
                  variant="primary"
                  className="w-full"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    document.querySelector('#final-cta')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                >
                  <span>Experience Now</span>
                  <ArrowUpRight className="w-4 h-4" />
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
