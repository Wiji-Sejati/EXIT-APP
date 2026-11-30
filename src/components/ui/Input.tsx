import React, { forwardRef } from 'react';
import { LucideIcon } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helperText?: string;
  error?: string;
  iconLeft?: LucideIcon;
  iconRight?: LucideIcon;
  onRightIconClick?: () => void;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  ({ label, helperText, error, iconLeft: IconLeft, iconRight: IconRight, onRightIconClick, className = '', id, required, ...props }, ref) => {
    const inputId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

    return (
      <div className="w-full space-y-1.5 text-left">
        {label && (
          <label htmlFor={inputId} className="block text-xs font-semibold text-navy">
            {label}
            {required && <span className="text-status-error ml-0.5">*</span>}
          </label>
        )}

        <div className="relative">
          {IconLeft && (
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-ink-muted">
              <IconLeft className="w-4 h-4" />
            </span>
          )}

          <input
            id={inputId}
            ref={ref}
            className={`
              w-full py-2 text-sm bg-surface rounded-md text-navy border placeholder:text-ink-muted/50
              focus:outline-none focus:ring-1 transition-colors
              ${IconLeft ? 'pl-9' : 'pl-3'}
              ${IconRight ? 'pr-9' : 'pr-3'}
              ${error
                ? 'border-status-error focus:border-status-error focus:ring-status-error'
                : 'border-border focus:border-navy focus:ring-navy'
              }
              ${className}
            `}
            {...props}
          />

          {IconRight && (
            <button
              type="button"
              onClick={onRightIconClick}
              disabled={!onRightIconClick}
              className={`absolute inset-y-0 right-0 pr-3 flex items-center ${
                onRightIconClick ? 'text-ink-muted hover:text-navy cursor-pointer' : 'text-ink-muted pointer-events-none'
              }`}
            >
              <IconRight className="w-4 h-4" />
            </button>
          )}
        </div>

        {error ? (
          <p className="text-[11px] text-status-error leading-tight font-medium">{error}</p>
        ) : helperText ? (
          <p className="text-[11px] text-ink-muted leading-tight">{helperText}</p>
        ) : null}
      </div>
    );
  }
);

Input.displayName = 'Input';
