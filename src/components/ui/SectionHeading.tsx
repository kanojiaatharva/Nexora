import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface SectionHeadingProps {
  kicker?: string;
  title: string;
  italicWord?: string;
  subtitle?: string;
  align?: 'center' | 'left';
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  kicker,
  title,
  italicWord,
  subtitle,
  align = 'center',
  className,
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
      className={cn(
        'max-w-3xl mb-14 md:mb-20',
        align === 'center' ? 'mx-auto text-center' : 'text-left',
        className
      )}
    >
      {kicker && (
        <div className="inline-flex items-center gap-2 px-3.5 py-1 mb-4 rounded-full border border-champagne/25 bg-champagne-subtle text-champagne text-xs font-medium tracking-[0.2em] uppercase">
          <span className="w-1.5 h-1.5 rounded-full bg-champagne animate-pulse" />
          {kicker}
        </div>
      )}

      <h2 className="font-heading text-3xl sm:text-4xl md:text-5xl lg:text-6xl text-ivory font-bold tracking-tight leading-[1.12]">
        {title}{' '}
        {italicWord && (
          <span className="font-accent italic font-normal text-champagne">
            {italicWord}
          </span>
        )}
      </h2>

      {subtitle && (
        <p className="mt-5 text-base sm:text-lg text-ivory-muted font-sans font-light leading-relaxed max-w-2xl mx-auto">
          {subtitle}
        </p>
      )}
    </motion.div>
  );
};
