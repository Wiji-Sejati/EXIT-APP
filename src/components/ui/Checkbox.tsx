import React from 'react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
  label?: React.ReactNode;
  helperText?: string;
  error?: string;
}

export const Checkbox: React.FC<CheckboxProps> = ({
  label,
  helperText,
  error,
  className = '',
  id,
  ...props
}) => {
  const checkboxId = id || `chk-${Math.random().toString(36).substring(2, 7)}`;

  return (
    <div className="space-y-1 text-left">
      <label htmlFor={checkboxId} className="inline-flex items-start gap-2.5 cursor-pointer select-none">
        <input
          id={checkboxId}
          type="checkbox"
          className={`
            mt-0.5 w-4 h-4 rounded border-border text-navy focus:ring-navy focus:ring-offset-1 transition-colors
            ${className}
          `}
          {...props}
        />
        {label && <span className="text-xs text-ink leading-snug">{label}</span>}
      </label>

      {error ? (
        <p className="text-[11px] text-status-error leading-tight font-medium pl-6">{error}</p>
      ) : helperText ? (
        <p className="text-[11px] text-ink-muted leading-tight pl-6">{helperText}</p>
      ) : null}
    </div>
  );
};
