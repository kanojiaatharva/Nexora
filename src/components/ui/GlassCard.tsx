import React, { useRef, useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { cn } from '@/lib/utils';

interface GlassCardProps extends React.HTMLAttributes<HTMLDivElement> {
  children: React.ReactNode;
  variant?: 'default' | 'elevated' | 'accent';
  interactive?: boolean;
  className?: string;
  glowOnHover?: boolean;
}

export const GlassCard: React.FC<GlassCardProps> = ({
  children,
  variant = 'default',
  interactive = true,
  className,
  glowOnHover = true,
  ...props
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [isHovered, setIsHovered] = useState(false);

  // Mouse tilt physics using Framer Motion springs
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springConfig = { damping: 20, stiffness: 200, mass: 0.5 };
  const smoothMouseX = useSpring(mouseX, springConfig);
  const smoothMouseY = useSpring(mouseY, springConfig);

  // Controlled 3D tilt: max 2.5 degrees as mandated by master guidelines
  const rotateX = useTransform(smoothMouseY, [0, 1], [2.5, -2.5]);
  const rotateY = useTransform(smoothMouseX, [0, 1], [-2.5, 2.5]);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!interactive || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseEnter = () => {
    if (interactive) setIsHovered(true);
  };

  const handleMouseLeave = () => {
    if (!interactive) return;
    setIsHovered(false);
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  const variantStyles = {
    default: 'glass-panel hover:border-champagne/30',
    elevated: 'glass-panel-elevated hover:border-champagne/40',
    accent: 'glass-panel-accent border-champagne/35',
  };

  return (
    <motion.div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={{
        rotateX: interactive ? rotateX : 0,
        rotateY: interactive ? rotateY : 0,
        transformStyle: 'preserve-3d',
      }}
      whileHover={
        interactive
          ? {
              y: -4,
              transition: { duration: 0.25, ease: [0.4, 0, 0.2, 1] },
            }
          : undefined
      }
      className={cn(
        'relative rounded-card transition-colors duration-300 overflow-hidden',
        variantStyles[variant],
        interactive && 'cursor-pointer',
        className
      )}
      {...(props as any)}
    >
      {/* Subtle radial spotlight gradient following cursor */}
      {interactive && glowOnHover && isHovered && (
        <motion.div
          className="pointer-events-none absolute -inset-px rounded-card opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background: `radial-gradient(400px circle at ${smoothMouseX.get() * 100}% ${
              smoothMouseY.get() * 100
            }%, rgba(198, 163, 106, 0.12), transparent 80%)`,
            opacity: isHovered ? 1 : 0,
          }}
        />
      )}

      {/* Card Content Container */}
      <div className="relative z-10 h-full">{children}</div>
    </motion.div>
  );
};
