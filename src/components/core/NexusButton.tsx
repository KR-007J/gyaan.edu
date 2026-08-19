import React from 'react';
import { motion } from 'framer-motion';
import { sound } from '../../lib/soundEngine';

interface NexusButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  icon?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'emerald' | 'ghost' | 'glass';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

export const NexusButton: React.FC<NexusButtonProps> = ({
  children,
  onClick,
  icon,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
}) => {
  const handleClick = () => {
    if (disabled) return;
    sound.playClick();
    if (onClick) onClick();
  };

  const handleMouseEnter = () => {
    if (!disabled) sound.playHover();
  };

  const sizeClasses = {
    sm: 'px-3 py-1.5 text-xs rounded-xl gap-1.5 font-mono font-medium',
    md: 'px-4.5 py-2.5 text-xs sm:text-sm font-mono font-bold rounded-xl gap-2',
    lg: 'px-6 py-3.5 text-sm sm:text-base font-mono font-bold rounded-2xl gap-2.5',
  }[size];

  const variantClasses = {
    primary: 'bg-[#FF6B35] text-[#09090D] shadow-xl shadow-[#FF6B35]/20 hover:bg-[#FF6B35]/95 border border-[#FF6B35]/50 font-black tracking-tight',
    secondary: 'bg-white/5 text-slate-200 border border-white/10 hover:bg-white/10 hover:border-white/20 hover:text-white backdrop-blur-md',
    emerald: 'bg-[#10B981] text-[#09090D] shadow-xl shadow-[#10B981]/20 hover:bg-[#10B981]/95 border border-[#10B981]/50 font-black',
    glass: 'bg-white/5 text-white border border-white/15 hover:bg-white/10 shadow-lg shadow-black/40 backdrop-blur-xl',
    ghost: 'text-slate-400 hover:text-white hover:bg-white/5 border border-transparent',
  }[variant];

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.025, y: -1.5 }}
      whileTap={disabled ? {} : { scale: 0.96, y: 1 }}
      transition={{ type: 'spring', stiffness: 450, damping: 25, mass: 0.7 }}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      disabled={disabled}
      className={`relative inline-flex items-center justify-center cursor-pointer overflow-hidden transition-all duration-200 ${sizeClasses} ${variantClasses} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
    >
      {/* Specular Shimmer Sweep Effect */}
      <motion.div
        initial={{ x: '-100%' }}
        whileHover={{ x: '220%' }}
        transition={{ duration: 0.75, ease: 'easeInOut' }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent skew-x-12 pointer-events-none"
      />
      {icon && <span className="relative z-10 flex items-center">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};
