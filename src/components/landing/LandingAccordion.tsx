import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AccordionItem } from '@/components/ui/Accordion';

export interface LandingAccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
  className?: string;
}

export const LandingAccordion: React.FC<LandingAccordionProps> = ({
  items,
  defaultOpenId,
  className = '',
}) => {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId || null);

  const toggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <div className={`space-y-3 ${className}`}>
      {items.map((item) => {
        const isOpen = openId === item.id;

        return (
          <div
            key={item.id}
            className={`rounded-lg border transition-colors duration-300 px-5 sm:px-6 py-4 ${
              isOpen
                ? 'bg-ivory/80 border-gold/50 shadow-[0_6px_20px_rgba(8,31,59,0.06)]'
                : 'bg-surface/90 border-border hover:border-navy/25'
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between text-left gap-4 py-1 focus:outline-none group"
            >
              <span className="text-sm sm:text-base font-semibold text-navy group-hover:text-navy-light transition-colors duration-200 leading-snug">
                {item.title}
              </span>
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 transition-colors duration-200 ${
                  isOpen
                    ? 'bg-navy text-gold'
                    : 'bg-ivory text-ink-muted group-hover:text-navy'
                }`}
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-300 ease-out ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>

            <div className={`landing-accordion-body ${isOpen ? 'is-open' : ''}`}>
              <div className="landing-accordion-inner">
                <div className="pt-3 pb-1 text-xs sm:text-sm text-ink-muted leading-relaxed border-t border-border/60 mt-3">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
