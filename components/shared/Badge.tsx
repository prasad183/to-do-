import React from 'react';

interface BadgeProps {
  label: string;
  variant?: 'default' | 'primary' | 'success' | 'warning' | 'danger' | 'purple' | 'pink' | 'indigo';
  className?: string;
}

const Badge: React.FC<BadgeProps> = ({ label, variant = 'default', className = '' }) => {
  const variantStyles = {
    default: 'bg-slate-800/50 text-slate-300 border-slate-700',
    primary: 'bg-blue-600/20 text-blue-300 border-blue-500/30',
    success: 'bg-emerald-600/20 text-emerald-300 border-emerald-500/30',
    warning: 'bg-amber-600/20 text-amber-300 border-amber-500/30',
    danger: 'bg-red-600/20 text-red-300 border-red-500/30',
    purple: 'bg-purple-600/20 text-purple-300 border-purple-500/30',
    pink: 'bg-pink-600/20 text-pink-300 border-pink-500/30',
    indigo: 'bg-indigo-600/20 text-indigo-300 border-indigo-500/30',
  };

  return (
    <span
      className={`inline-flex items-center px-2.5 sm:px-3 py-1 rounded-full text-xs font-semibold shadow-sm backdrop-blur-sm border ${variantStyles[variant]} ${className}`}
    >
      {label}
    </span>
  );
};

export default Badge;
