import React from 'react';
import { LucideIcon, ChevronRight } from 'lucide-react';
import { Badge } from './Badge';

export interface DataRowProps {
  icon?: LucideIcon;
  title: string;
  subtitle?: string;
  detail?: string;
  amount?: string;
  statusText?: string;
  statusVariant?: 'success' | 'pending' | 'error' | 'info';
  selisihHarga?: string;
  onClick?: () => void;
  className?: string;
}

export const DataRow: React.FC<DataRowProps> = ({
  icon: Icon,
  title,
  subtitle,
  detail,
  amount,
  statusText,
  statusVariant,
  selisihHarga,
  onClick,
  className = '',
}) => {
  return (
    <div
      onClick={onClick}
      className={`
        p-4 bg-surface rounded-md border border-border flex flex-col sm:flex-row sm:items-center justify-between gap-3
        hover:border-navy/30 hover:shadow-sm transition-all
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      <div className="flex items-start sm:items-center gap-3 min-w-0">
        {Icon && (
          <div className="w-9 h-9 rounded-md bg-ivory border border-border flex items-center justify-center text-navy flex-shrink-0 mt-0.5 sm:mt-0">
            <Icon className="w-4 h-4 text-navy" />
          </div>
        )}
        <div className="min-w-0">
          <h4 className="text-xs sm:text-sm font-semibold text-navy truncate">{title}</h4>
          <div className="flex flex-wrap items-center gap-2 mt-0.5 text-xs text-ink-muted">
            {subtitle && <span>{subtitle}</span>}
            {subtitle && detail && <span>•</span>}
            {detail && <span>{detail}</span>}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between sm:justify-end gap-3 sm:gap-5 flex-shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-border/50">
        <div className="text-left sm:text-right">
          {amount && <p className="text-xs sm:text-sm font-bold text-navy">{amount}</p>}
          {selisihHarga && (
            <p className={`text-[11px] font-semibold ${selisihHarga.startsWith('-') ? 'text-status-error' : 'text-status-success'}`}>
              {selisihHarga}
            </p>
          )}
        </div>

        {statusText && (
          <Badge variant={statusVariant} statusText={statusText}>
            {statusText}
          </Badge>
        )}

        {onClick && <ChevronRight className="w-4 h-4 text-ink-muted hidden sm:block" />}
      </div>
    </div>
  );
};
