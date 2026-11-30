import React from 'react';
import { LucideIcon } from 'lucide-react';
import { Card } from './Card';

export interface StatCardProps {
  title: string;
  value: string;
  subtext?: string;
  badge?: string;
  icon?: LucideIcon;
  variant?: 'default' | 'navy';
  className?: string;
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  subtext,
  badge,
  icon: Icon,
  variant = 'default',
  className = '',
}) => {
  const isNavy = variant === 'navy';

  return (
    <Card
      variant={isNavy ? 'navy' : 'surface'}
      padding="md"
      className={`relative overflow-hidden ${className}`}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="space-y-1">
          <p className={`text-xs font-semibold ${isNavy ? 'text-white/80' : 'text-ink-muted'}`}>
            {title}
          </p>
          <p className={`text-xl sm:text-2xl font-bold tracking-tight ${isNavy ? 'text-gold' : 'text-navy'}`}>
            {value}
          </p>
          {subtext && (
            <p className={`text-xs ${isNavy ? 'text-white/70' : 'text-ink-muted'}`}>
              {subtext}
            </p>
          )}
        </div>

        {badge && (
          <span
            className={`
              inline-flex items-center px-2 py-0.5 rounded text-xs font-semibold
              ${isNavy ? 'bg-gold/20 text-gold' : 'bg-status-success-bg text-status-success'}
            `}
          >
            {badge}
          </span>
        )}

        {Icon && !badge && (
          <div
            className={`
              w-9 h-9 rounded-md flex items-center justify-center
              ${isNavy ? 'bg-white/10 text-gold' : 'bg-navy/5 text-navy'}
            `}
          >
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>
    </Card>
  );
};
