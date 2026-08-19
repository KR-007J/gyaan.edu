import React from 'react';
import { motion } from 'framer-motion';
import { sound } from '../../lib/soundEngine';

interface ClaudeButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  icon?: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'sage' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
}

export const ClaudeButton: React.FC<ClaudeButtonProps> = ({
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
    sm: 'px-3 py-1.5 text-xs rounded-xl gap-1.5 font-sans font-medium',
    md: 'px-4.5 py-2.5 text-xs sm:text-sm font-sans font-semibold rounded-xl gap-2',
    lg: 'px-6 py-3.5 text-sm sm:text-base font-sans font-semibold rounded-2xl gap-2.5',
  }[size];

  const variantClasses = {
    primary: 'bg-[#CC785C] text-[#14120E] shadow-lg shadow-[#CC785C]/20 hover:bg-[#D97757] border border-[#CC785C]/60 font-bold',
    secondary: 'bg-white/5 text-[#EDE8E2] border border-white/10 hover:bg-white/10 hover:border-white/20 hover:text-white backdrop-blur-md',
    sage: 'bg-[#4EA37E] text-[#14120E] shadow-lg shadow-[#4EA37E]/20 hover:bg-[#5BB88F] border border-[#4EA37E]/60 font-bold',
    ghost: 'text-[#9E978E] hover:text-[#EDE8E2] hover:bg-white/5 border border-transparent',
  }[variant];

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.02, y: -1 }}
      whileTap={disabled ? {} : { scale: 0.97, y: 1 }}
      transition={{ type: 'spring', stiffness: 400, damping: 25, mass: 0.7 }}
      onClick={handleClick}
      onMouseEnter={handleMouseEnter}
      disabled={disabled}
      className={`relative inline-flex items-center justify-center cursor-pointer overflow-hidden transition-all duration-200 ${sizeClasses} ${variantClasses} ${
        disabled ? 'opacity-50 cursor-not-allowed' : ''
      } ${className}`}
    >
      {/* Delicate warm sheen sweep */}
      <motion.div
        initial={{ x: '-100%' }}
        whileHover={{ x: '220%' }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
        className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12 pointer-events-none"
      />
      {icon && <span className="relative z-10 flex items-center">{icon}</span>}
      <span className="relative z-10">{children}</span>
    </motion.button>
  );
};
