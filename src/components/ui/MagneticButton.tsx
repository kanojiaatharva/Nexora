import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import { cn } from '@/lib/utils';

interface MagneticButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  isFeatured?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLButtonElement>) => void;
}

export const MagneticButton: React.FC<MagneticButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isFeatured = false,
  className,
  onClick,
  ...props
}) => {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);

  const handleClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (buttonRef.current) {
      const rect = buttonRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const newRipple = { x, y, id: Date.now() };

      setRipples((prev) => [...prev.slice(-3), newRipple]);
      setTimeout(() => {
        setRipples((prev) => prev.filter((r) => r.id !== newRipple.id));
      }, 600);
    }
    onClick?.(e);
  };

  const sizeStyles = {
    sm: 'px-4 py-2 text-xs min-h-[40px]',
    md: 'px-6 py-3 text-sm min-h-[46px]',
    lg: 'px-8 py-4 text-base min-h-[52px]',
  };

  const variantStyles = {
    primary:
      'bg-champagne text-background font-semibold hover:bg-champagne-hover shadow-gold-glow hover:shadow-gold-glow-lg border border-champagne/40',
    secondary:
      'glass-panel text-ivory hover:text-white border-white/15 hover:border-champagne/50 hover:bg-white/[0.08] shadow-glass-sm',
    ghost:
      'bg-transparent text-ivory-muted hover:text-ivory hover:bg-white/[0.04]',
  };

  return (
    <motion.button
      ref={buttonRef}
      onClick={handleClick}
      whileHover={{
        scale: 1.02,
        y: -2,
        transition: { duration: 0.2, ease: [0.4, 0, 0.2, 1] },
      }}
      whileTap={{
        scale: 0.98,
        y: 0,
        transition: { duration: 0.1 },
      }}
      className={cn(
        'relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-button tracking-wide font-sans cursor-pointer transition-all duration-200 select-none group',
        sizeStyles[size],
        variantStyles[variant],
        className
      )}
      {...(props as any)}
    >
      {/* Featured CTA: Ambient subtle gold moving shimmer highlight */}
      {isFeatured && (
        <span className="pointer-events-none absolute -inset-full animate-[spin_6s_linear_infinite] bg-[conic-gradient(from_90deg_at_50%_50%,transparent_0%,rgba(198,163,106,0.3)_50%,transparent_100%)] opacity-40 blur-sm" />
      )}

      {/* Ripple click effect */}
      {ripples.map((ripple) => (
        <span
          key={ripple.id}
          className="pointer-events-none absolute rounded-full bg-white/20 animate-ping"
          style={{
            left: ripple.x - 20,
            top: ripple.y - 20,
            width: 40,
            height: 40,
          }}
        />
      ))}

      {/* Button content */}
      <span className="relative z-10 inline-flex items-center gap-2">
        {children}
      </span>
    </motion.button>
  );
};
