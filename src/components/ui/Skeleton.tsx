import React from 'react';

export interface SkeletonProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'text' | 'rect' | 'circle';
}

export const Skeleton: React.FC<SkeletonProps> = ({
  variant = 'rect',
  className = '',
  ...props
}) => {
  const variantClasses = {
    text: 'h-4 w-full rounded',
    rect: 'rounded-md',
    circle: 'rounded-full',
  };

  return (
    <div
      className={`
        animate-pulse bg-navy/10
        ${variantClasses[variant]}
        ${className}
      `}
      {...props}
    />
  );
};

export const SkeletonCard: React.FC = () => (
  <div className="p-5 bg-surface rounded-lg border border-border shadow-card space-y-3">
    <div className="flex items-center justify-between">
      <Skeleton className="h-4 w-24" />
      <Skeleton className="h-5 w-16" />
    </div>
    <Skeleton className="h-32 w-full" />
    <Skeleton className="h-4 w-3/4" />
    <div className="flex justify-between pt-2">
      <Skeleton className="h-3 w-20" />
      <Skeleton className="h-3 w-20" />
    </div>
  </div>
);

export const SkeletonRow: React.FC = () => (
  <div className="p-4 bg-surface rounded-md border border-border flex items-center justify-between gap-4">
    <div className="flex items-center gap-3 w-1/2">
      <Skeleton className="w-9 h-9 rounded-md flex-shrink-0" />
      <div className="space-y-1.5 w-full">
        <Skeleton className="h-4 w-3/4" />
        <Skeleton className="h-3 w-1/2" />
      </div>
    </div>
    <div className="space-y-1.5 w-24">
      <Skeleton className="h-4 w-full" />
      <Skeleton className="h-3 w-2/3 ml-auto" />
    </div>
  </div>
);
