import React from 'react';
import { ChevronDown } from 'lucide-react';
import { UserFlowItem } from './userFlowData';
import {
  LinearFlowSteps,
  MenuGridFlow,
  VerticalFlowStepNode,
} from './UserFlowStepNode';

export interface UserFlowCardProps {
  flow: UserFlowItem;
  isOpen: boolean;
  onToggle: () => void;
}

export const UserFlowCard: React.FC<UserFlowCardProps> = ({
  flow,
  isOpen,
  onToggle,
}) => {
  const countLabel =
    flow.layoutType === 'menu-grid' && flow.menuItems
      ? `${flow.menuItems.length} menu`
      : `${flow.steps.length} tahap`;

  return (
    <div
      className={`rounded-lg border bg-surface shadow-card transition-all overflow-hidden ${
        isOpen ? 'border-navy/35' : 'border-border hover:border-navy/25'
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        aria-expanded={isOpen}
        className="w-full px-4 sm:px-6 py-4 flex items-center justify-between gap-4 text-left focus:outline-none focus:ring-2 focus:ring-navy/20"
      >
        <div className="flex items-start sm:items-center gap-3.5 min-w-0">
          <span className="inline-flex items-center justify-center px-3 py-1.5 rounded-md bg-gradient-to-br from-gold to-gold-hover text-navy text-xs font-semibold flex-shrink-0 shadow-card">
            {flow.code}
          </span>

          <div className="min-w-0 space-y-0.5">
            <h3 className="text-sub text-navy font-semibold leading-snug">
              {flow.title}
            </h3>
            {!isOpen && (
              <p className="text-xs sm:text-body-sm font-normal text-ink-muted line-clamp-1">
                {flow.summary}
              </p>
            )}
          </div>
        </div>

        <div className="flex items-center gap-2.5 flex-shrink-0">
          <span className="hidden sm:inline-flex items-center px-2.5 py-1 rounded-md bg-ivory border border-border text-[11px] font-semibold text-navy">
            {countLabel}
          </span>
          <span
            className={`w-8 h-8 rounded-md flex items-center justify-center transition-colors ${
              isOpen ? 'bg-navy text-gold' : 'bg-ivory text-navy'
            }`}
          >
            <ChevronDown
              className={`w-4 h-4 transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
            />
          </span>
        </div>
      </button>

      {isOpen && (
        <div className="px-4 sm:px-6 pb-5 pt-3 border-t border-border bg-ivory/25 space-y-4">
          {flow.layoutType === 'linear' && (
            <LinearFlowSteps steps={flow.steps} />
          )}

          {flow.layoutType === 'menu-grid' && flow.menuItems && (
            <MenuGridFlow
              menuItems={flow.menuItems}
              description={flow.steps[0]?.description}
            />
          )}

          {flow.layoutType === 'vertical-branch' && (
            <div className="pt-1">
              {flow.steps.map((step, idx) => (
                <VerticalFlowStepNode
                  key={step.number}
                  step={step}
                  isLast={idx === flow.steps.length - 1}
                />
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
