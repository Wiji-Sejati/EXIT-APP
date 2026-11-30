import React from 'react';

export type BadgeVariant = 'success' | 'pending' | 'error' | 'info' | 'gold' | 'default';

export interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  statusText?: string;
  dot?: boolean;
  size?: 'sm' | 'md';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant,
  statusText,
  dot = true,
  size = 'sm',
  className = '',
}) => {
  // Auto-detect variant based on statusText if not explicitly provided
  let determinedVariant = variant;
  const textToCheck = (statusText || (typeof children === 'string' ? children : '')).toLowerCase();

  if (!determinedVariant) {
    if (['selesai', 'disetujui', 'mitra resmi', 'terverifikasi', 'berhasil', 'disepakati', 'aktif'].some(s => textToCheck.includes(s))) {
      determinedVariant = 'success';
    } else if (['menunggu', 'dalam proses', 'dalam negosiasi'].some(s => textToCheck.includes(s))) {
      determinedVariant = 'pending';
    } else if (['ditolak', 'dibatalkan'].some(s => textToCheck.includes(s))) {
      determinedVariant = 'error';
    } else if (['informasi', 'p2p lending', 'scf', 'crowdfunding'].some(s => textToCheck.includes(s))) {
      determinedVariant = 'info';
    } else {
      determinedVariant = 'default';
    }
  }

  const variantStyles: Record<BadgeVariant, { container: string; dot: string }> = {
    success: {
      container: 'bg-status-success-bg text-status-success border-status-success/20',
      dot: 'bg-status-success',
    },
    pending: {
      container: 'bg-status-pending-bg text-status-pending border-status-pending/20',
      dot: 'bg-status-pending',
    },
    error: {
      container: 'bg-status-error-bg text-status-error border-status-error/20',
      dot: 'bg-status-error',
    },
    info: {
      container: 'bg-status-info-bg text-status-info border-status-info/20',
      dot: 'bg-status-info',
    },
    gold: {
      container: 'bg-gold/15 text-navy border-gold/30',
      dot: 'bg-gold',
    },
    default: {
      container: 'bg-navy/5 text-ink-muted border-border',
      dot: 'bg-ink-muted',
    },
  };

  const currentStyle = variantStyles[determinedVariant || 'default'];

  const sizeClasses = {
    sm: 'text-[11px] px-2 py-0.5 gap-1.5',
    md: 'text-xs px-2.5 py-1 gap-2',
  };

  return (
    <span
      className={`
        inline-flex items-center font-medium rounded-md border
        ${sizeClasses[size]}
        ${currentStyle.container}
        ${className}
      `}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full flex-shrink-0 ${currentStyle.dot}`} />}
      <span className="leading-none">{children}</span>
    </span>
  );
};
