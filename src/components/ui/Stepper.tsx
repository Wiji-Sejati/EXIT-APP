import React from 'react';
import { Check } from 'lucide-react';

export interface StepItem {
  id: number;
  title: string;
  description?: string;
}

export interface StepperProps {
  steps: StepItem[];
  currentStep: number;
  className?: string;
}

export const Stepper: React.FC<StepperProps> = ({
  steps,
  currentStep,
  className = '',
}) => {
  return (
    <div className={`w-full ${className}`}>
      <div className="grid grid-cols-4 gap-2">
        {steps.map((step) => {
          const isCompleted = step.id < currentStep;
          const isCurrent = step.id === currentStep;

          return (
            <div key={step.id} className="flex flex-col items-center text-center">
              <div
                className={`
                  w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold mb-1.5 transition-colors
                  ${isCompleted
                    ? 'bg-status-success text-white'
                    : isCurrent
                    ? 'bg-gold text-navy font-bold ring-2 ring-gold/40'
                    : 'bg-ivory text-ink-muted border border-border'
                  }
                `}
              >
                {isCompleted ? <Check className="w-4 h-4 stroke-[2.5]" /> : step.id}
              </div>
              <span
                className={`
                  text-[11px] font-medium leading-tight hidden sm:block
                  ${isCurrent ? 'text-navy font-bold' : isCompleted ? 'text-navy font-medium' : 'text-ink-muted'}
                `}
              >
                {step.title}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};
