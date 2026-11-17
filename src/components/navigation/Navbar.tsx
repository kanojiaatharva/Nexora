import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { MagneticButton } from '@/components/ui/MagneticButton';
import { cn } from '@/lib/utils';

interface NavItem {
  label: string;
  href: string;
  id: string;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Vision', href: '#hero', id: 'hero' },
  { label: 'Features', href: '#features', id: 'features' },
  { label: 'Curation', href: '#testimonials', id: 'testimonials' },
  { label: 'Experience', href: '#final-cta', id: 'final-cta' },
];

export const Navbar: React.FC = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      // Active section detection
      const scrollPosition = window.scrollY + 200;
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(item.id);
            break;
          }
        }
      }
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
          'flex items-center justify-between px-6 py-3 sm:px-7 sm:py-3.5',
          isScrolled
            ? 'glass-panel-elevated shadow-glass-md border-white/20 bg-surface/90 backdrop-blur-heavy'
            : 'bg-surface/50 backdrop-blur-md border border-white/10'
        )}
      >
        {/* Brand Logo in Playfair Display with Champagne Accent */}
        <a
          href="#hero"
          onClick={(e) => scrollToSection(e, '#hero')}
          className="group flex items-center gap-1.5 focus:outline-none cursor-pointer"
          aria-label="NEXORA Home"
        >
          <span className="font-heading text-xl sm:text-2xl font-bold tracking-widest text-ivory transition-colors group-hover:text-champagne">
            NEXORA
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-champagne shadow-gold-glow animate-pulse" />
        </a>

        {/* Desktop Navigation Links with Active Indicator */}
        <div className="hidden md:flex items-center gap-8">
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => scrollToSection(e, item.href)}
                aria-current={isActive ? 'page' : undefined}
                className={cn(
                  'text-xs uppercase tracking-[0.2em] font-medium transition-all duration-200 relative py-1.5 cursor-pointer',
                  isActive
                    ? 'text-champagne font-semibold'
                    : 'text-ivory-muted hover:text-ivory'
                )}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="activeNavIndicator"
                    className="absolute bottom-0 left-0 right-0 h-[1.5px] bg-champagne shadow-gold-glow rounded-full"
                    transition={{ type: 'spring', stiffness: 350, damping: 30 }}
                  />
                )}
              </a>
            );
          })}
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
            className="shadow-gold-glow"
          >
            <span>Explore</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </MagneticButton>
        </div>

        {/* Mobile Menu Hamburger */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-ivory-muted hover:text-ivory focus:outline-none rounded-lg cursor-pointer"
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
            className="md:hidden pointer-events-auto mt-2 mx-auto max-w-sm rounded-2xl glass-panel-elevated p-6 border border-white/20 shadow-glass-lg bg-surface/95 backdrop-blur-heavy"
          >
            <div className="flex flex-col gap-4">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => scrollToSection(e, item.href)}
                  className={cn(
                    'text-sm font-medium tracking-wider py-2.5 border-b border-white/5 transition-colors cursor-pointer',
                    activeSection === item.id ? 'text-champagne font-semibold' : 'text-ivory hover:text-champagne'
                  )}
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
                  <ArrowUpRight className="w-4 h-4 ml-1" />
                </MagneticButton>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
