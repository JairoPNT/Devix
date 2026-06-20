import React from 'react';

interface GlassButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'cyan' | 'magenta';
  children: React.ReactNode;
}

export const GlassButton: React.FC<GlassButtonProps> = ({ 
  variant = 'cyan', 
  children, 
  className = '', 
  ...props 
}) => {
  const hoverClass = variant === 'cyan' ? 'btn-glass' : 'btn-glass btn-glass-magenta';

  return (
    <button 
      className={`px-5 py-2.5 rounded-xl font-semibold shadow-glass-shadow text-corporate-slate transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${hoverClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};
