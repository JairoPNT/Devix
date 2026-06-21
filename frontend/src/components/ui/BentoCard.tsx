import React from 'react';

interface BentoCardProps {
  children: React.ReactNode;
  className?: string;
  glowColor?: 'cyan' | 'magenta' | 'none';
}

export const BentoCard: React.FC<BentoCardProps> = ({ 
  children, 
  className = '', 
  glowColor = 'none' 
}) => {
  const glowClasses = {
    cyan: 'hover:border-neon-cyan/50 hover:shadow-neon-glow glow-card-cyan',
    magenta: 'hover:border-neon-magenta/50 hover:shadow-neon-glow-magenta glow-card-magenta',
    none: 'hover:border-slate-300'
  };

  return (
    <div className={`glass-container p-6 transition-all duration-300 ${glowClasses[glowColor]} ${className}`}>
      {children}
    </div>
  );
};
