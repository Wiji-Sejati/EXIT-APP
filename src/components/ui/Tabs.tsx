import React from 'react';

export interface TabItem {
  id: string;
  label: string;
  count?: number;
}

export interface TabsProps {
  tabs: TabItem[];
  activeTab: string;
  onChange: (tabId: string) => void;
  className?: string;
}

export const Tabs: React.FC<TabsProps> = ({
  tabs,
  activeTab,
  onChange,
  className = '',
}) => {
  return (
    <div className={`flex items-center gap-1 border-b border-border overflow-x-auto no-scrollbar ${className}`}>
      {tabs.map((tab) => {
        const isActive = activeTab === tab.id;
        return (
          <button
            key={tab.id}
            type="button"
            onClick={() => onChange(tab.id)}
            className={`
              relative px-3.5 py-2.5 text-xs font-semibold whitespace-nowrap transition-colors flex items-center gap-1.5
              ${isActive ? 'text-navy' : 'text-ink-muted hover:text-navy'}
            `}
          >
            <span>{tab.label}</span>
            {typeof tab.count === 'number' && (
              <span
                className={`
                  px-1.5 py-0.5 rounded-full text-[10px] font-bold
                  ${isActive ? 'bg-gold text-navy' : 'bg-ivory text-ink-muted border border-border'}
                `}
              >
                {tab.count}
              </span>
            )}
            {isActive && (
              <span className="absolute bottom-0 left-0 right-0 h-0.5 bg-gold rounded-t-full" />
            )}
          </button>
        );
      })}
    </div>
  );
};
