import React from 'react';
import { ChevronDown } from 'lucide-react';

export interface SelectOption {
  value: string;
  label: string;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string;
  helperText?: string;
  error?: string;
  options: SelectOption[];
}

export const Select: React.FC<SelectProps> = ({
  label,
  helperText,
  error,
  options,
  className = '',
  id,
  ...props
}) => {
  const selectId = id || (label ? label.toLowerCase().replace(/\s+/g, '-') : undefined);

  return (
    <div className="w-full space-y-1.5 text-left">
      {label && (
        <label htmlFor={selectId} className="block text-xs font-semibold text-navy">
          {label}
        </label>
      )}

      <div className="relative">
        <select
          id={selectId}
          className={`
            w-full pl-3 pr-8 py-2 text-xs md:text-sm bg-surface rounded-md text-navy border appearance-none
            focus:outline-none focus:ring-1 transition-colors cursor-pointer
            ${error
              ? 'border-status-error focus:border-status-error focus:ring-status-error'
              : 'border-border focus:border-navy focus:ring-navy'
            }
            ${className}
          `}
          {...props}
        >
          {options.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
        <span className="absolute inset-y-0 right-0 pr-2.5 flex items-center pointer-events-none text-ink-muted">
          <ChevronDown className="w-4 h-4" />
        </span>
      </div>

      {error ? (
        <p className="text-[11px] text-status-error leading-tight font-medium">{error}</p>
      ) : helperText ? (
        <p className="text-[11px] text-ink-muted leading-tight">{helperText}</p>
      ) : null}
    </div>
  );
};
