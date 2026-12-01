import React from 'react';
import {
  ArrowRight,
  ArrowDown,
  GitBranch,
  AlertTriangle,
  LayoutGrid,
} from 'lucide-react';
import { FlowStep } from './userFlowData';

export interface LinearFlowStepsProps {
  steps: FlowStep[];
}

export const LinearFlowSteps: React.FC<LinearFlowStepsProps> = ({ steps }) => {
  return (
    <div className="flex flex-col md:flex-row md:flex-wrap items-stretch gap-2.5">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;
        return (
          <React.Fragment key={step.number}>
            <div className="flex-1 min-w-[175px] rounded-md border border-border bg-ivory/70 p-3.5 flex flex-col gap-1.5">
              <div className="flex items-center gap-2.5">
                <span className="w-6 h-6 rounded-full bg-gradient-to-br from-gold to-gold-hover text-navy text-xs font-semibold flex items-center justify-center flex-shrink-0 shadow-card">
                  {step.number}
                </span>
                <span className="text-body-sm font-semibold text-navy leading-snug">
                  {step.title}
                </span>
              </div>
              {step.description && (
                <p className="text-xs font-normal text-ink-muted leading-relaxed pl-8">
                  {step.description}
                </p>
              )}
            </div>

            {!isLast && (
              <div
                className="flex items-center justify-center text-navy/40 flex-shrink-0 py-0.5 md:py-0"
                aria-hidden="true"
              >
                <ArrowRight className="hidden md:block w-4 h-4" />
                <ArrowDown className="md:hidden w-4 h-4" />
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
};

export interface MenuGridFlowProps {
  menuItems: string[];
  description?: string;
}

export const MenuGridFlow: React.FC<MenuGridFlowProps> = ({ menuItems, description }) => {
  return (
    <div className="space-y-4">
      {description && (
        <div className="flex items-start gap-2.5 text-body-sm font-normal text-ink-muted bg-ivory/60 border border-border rounded-md p-3.5">
          <LayoutGrid className="w-4 h-4 text-navy flex-shrink-0 mt-0.5" />
          <span>{description}</span>
        </div>
      )}

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2.5">
        {menuItems.map((item, idx) => (
          <div
            key={item}
            className="flex items-center gap-2.5 rounded-md border border-border bg-surface px-3.5 py-2.5 shadow-card"
          >
            <span className="w-5 h-5 rounded-full bg-gradient-to-br from-gold to-gold-hover text-navy text-[11px] font-semibold flex items-center justify-center flex-shrink-0">
              {idx + 1}
            </span>
            <span className="text-xs font-semibold text-navy truncate">{item}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export interface VerticalFlowStepNodeProps {
  step: FlowStep;
  isLast: boolean;
}

export const VerticalFlowStepNode: React.FC<VerticalFlowStepNodeProps> = ({
  step,
  isLast,
}) => {
  return (
    <div className="relative flex gap-3.5 sm:gap-4">
      {/* Kolom indikator angka & garis penghubung vertikal */}
      <div className="flex flex-col items-center flex-shrink-0">
        <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-gold to-gold-hover text-navy text-xs font-semibold flex items-center justify-center shadow-card z-10">
          {step.number}
        </div>
        {!isLast && (
          <div className="w-px flex-1 bg-gold/50 my-1.5" aria-hidden="true" />
        )}
      </div>

      {/* Konten langkah */}
      <div className={`flex-1 ${isLast ? 'pb-1' : 'pb-5'}`}>
        <div className="rounded-md border border-border bg-ivory/50 p-3.5 sm:p-4 space-y-2.5">
          <div className="space-y-1">
            <h4 className="text-body-sm font-semibold text-navy leading-snug">
              {step.title}
            </h4>
            {step.description && (
              <p className="text-xs sm:text-body-sm font-normal text-ink-muted leading-relaxed">
                {step.description}
              </p>
            )}
          </div>

          {/* Sub-langkah bertingkat */}
          {step.subSteps && step.subSteps.length > 0 && (
            <ul className="space-y-1.5 pl-3 border-l-2 border-gold">
              {step.subSteps.map((sub, idx) => (
                <li
                  key={idx}
                  className="text-xs font-normal text-navy leading-relaxed"
                >
                  {sub}
                </li>
              ))}
            </ul>
          )}

          {/* Callout aturan / catatan penting (mis. Kolek 5) */}
          {step.calloutNote && (
            <div className="flex items-start gap-2 rounded-md border border-status-error/30 bg-status-error-bg px-3 py-2 text-xs font-semibold text-status-error">
              <AlertTriangle className="w-4 h-4 flex-shrink-0 mt-0.5" />
              <span className="leading-relaxed">{step.calloutNote}</span>
            </div>
          )}

          {/* Percabangan alur (contoh: UF 2 Registrasi 3 Tahap vs Login) */}
          {step.branches && step.branches.length > 0 && (
            <div className="pt-2 space-y-3">
              {step.branches.map((branch) => (
                <div
                  key={branch.id}
                  className={`rounded-md border p-3.5 space-y-3 ${
                    branch.isPrimary
                      ? 'border-navy/20 bg-surface shadow-card'
                      : 'border-border bg-ivory'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2 text-xs font-semibold text-navy">
                      <GitBranch className="w-3.5 h-3.5 text-navy flex-shrink-0" />
                      <span>{branch.label}</span>
                    </div>
                    {branch.badgeText && (
                      <span
                        className={`text-[11px] font-semibold px-2 py-0.5 rounded-md ${
                          branch.isPrimary
                            ? 'bg-navy text-gold'
                            : 'bg-gold/20 text-navy border border-gold/40'
                        }`}
                      >
                        {branch.badgeText}
                      </span>
                    )}
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-2.5">
                    {branch.steps.map((bStep, bIdx) => (
                      <div
                        key={bIdx}
                        className={`rounded-md border border-border bg-ivory/60 p-3 space-y-1 ${
                          branch.steps.length === 1 ? 'md:col-span-3' : ''
                        }`}
                      >
                        <div className="flex items-center gap-2">
                          <span className="px-2 py-0.5 rounded bg-navy text-gold text-[11px] font-semibold">
                            {bStep.stepLabel}
                          </span>
                          <span className="text-xs font-semibold text-navy">
                            {bStep.title}
                          </span>
                        </div>
                        <p className="text-xs font-normal text-ink-muted leading-relaxed">
                          {bStep.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
