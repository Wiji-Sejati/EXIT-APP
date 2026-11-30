import React from 'react';
import { AlertCircle, RotateCcw } from 'lucide-react';
import { Button } from '@/components/ui/Button';

export type ScreenState = 'default' | 'loading' | 'empty' | 'error';

export interface StateControllerProps {
  currentState: ScreenState;
  onStateChange: (state: ScreenState) => void;
  className?: string;
}

export const StateController: React.FC<StateControllerProps> = ({
  currentState,
  onStateChange,
  className = '',
}) => {
  return (
    <div
      className={`
        fixed bottom-4 right-4 z-40 bg-surface/90 backdrop-blur-md border border-border rounded-md shadow-lg p-1.5 flex items-center gap-1
        text-[11px] font-semibold text-navy select-none
        ${className}
      `}
    >
      <span className="px-2 text-ink-muted hidden sm:inline">State:</span>
      {(['default', 'loading', 'empty', 'error'] as ScreenState[]).map((state) => (
        <button
          key={state}
          type="button"
          onClick={() => onStateChange(state)}
          className={`
            px-2 py-1 rounded capitalize transition-colors
            ${currentState === state ? 'bg-gold text-navy font-bold' : 'hover:bg-ivory text-ink-muted'}
          `}
        >
          {state}
        </button>
      ))}
    </div>
  );
};

export const ErrorState: React.FC<{ onRetry?: () => void }> = ({ onRetry }) => (
  <div className="p-8 text-center bg-surface rounded-lg border border-border shadow-card flex flex-col items-center justify-center space-y-3">
    <div className="w-12 h-12 rounded-full bg-status-error-bg flex items-center justify-center text-status-error">
      <AlertCircle className="w-6 h-6" />
    </div>
    <h3 className="text-sm sm:text-base font-bold text-navy">Data belum bisa dimuat. Coba lagi.</h3>
    <p className="text-xs text-ink-muted max-w-sm">
      Terjadi kendala saat menghubungkan ke sistem data. Silakan tekan tombol di bawah untuk memuat ulang.
    </p>
    {onRetry && (
      <div className="pt-2">
        <Button variant="secondary" size="sm" iconLeft={RotateCcw} onClick={onRetry}>
          Coba Lagi
        </Button>
      </div>
    )}
  </div>
);
