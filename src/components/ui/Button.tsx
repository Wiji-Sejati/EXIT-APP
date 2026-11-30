import React from 'react';
import { LucideIcon, Loader2 } from 'lucide-react';

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost' | 'danger';
  size?: 'sm' | 'md' | 'lg';
  isLoading?: boolean;
  iconLeft?: LucideIcon;
  iconRight?: LucideIcon;
}

export const Button: React.FC<ButtonProps> = ({
  children,
  variant = 'primary',
  size = 'md',
  isLoading = false,
  disabled,
  iconLeft: IconLeft,
  iconRight: IconRight,
  className = '',
  ...props
}) => {
  const baseClasses = 'inline-flex items-center justify-center font-semibold rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-offset-1 select-none';

  const sizeClasses = {
    sm: 'text-xs px-3 py-1.5 gap-1.5 h-8',
    md: 'text-xs px-4 py-2 gap-2 h-10',
    lg: 'text-sm px-5 py-2.5 gap-2.5 h-11',
  };

  const variantClasses = {
    primary: 'bg-gold hover:bg-gold-hover text-navy shadow-sm focus:ring-gold active:bg-gold-hover disabled:bg-gold/40 disabled:text-navy/40',
    secondary: 'border border-navy text-navy hover:bg-navy/5 focus:ring-navy active:bg-navy/10 disabled:border-navy/30 disabled:text-navy/30',
    outline: 'border border-border text-navy bg-surface hover:bg-ivory focus:ring-navy disabled:opacity-40',
    ghost: 'text-ink-muted hover:text-navy hover:bg-ivory focus:ring-navy disabled:opacity-40',
    danger: 'bg-status-error text-white hover:opacity-90 focus:ring-status-error disabled:opacity-40',
  };

  return (
    <button
      className={`
        ${baseClasses}
        ${sizeClasses[size]}
        ${variantClasses[variant]}
        ${disabled || isLoading ? 'cursor-not-allowed opacity-60' : 'cursor-pointer'}
        ${className}
      `}
      disabled={disabled || isLoading}
      {...props}
    >
      {isLoading ? (
        <>
          <Loader2 className="w-3.5 h-3.5 animate-spin" />
          <span>Memproses...</span>
        </>
      ) : (
        <>
          {IconLeft && <IconLeft className="w-4 h-4 flex-shrink-0" />}
          <span>{children}</span>
          {IconRight && <IconRight className="w-4 h-4 flex-shrink-0" />}
        </>
      )}
    </button>
  );
};
