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
    <div className={`divide-y divide-border border-y border-border ${className}`}>
      {items.map((item) => {
        const isOpen = openId === item.id;

        return (
          <div key={item.id} className="py-3">
            <button
              type="button"
              onClick={() => toggle(item.id)}
              aria-expanded={isOpen}
              className="w-full flex items-center justify-between text-left gap-4 py-1.5 focus:outline-none group"
            >
              <span className="text-xs sm:text-sm font-semibold text-navy group-hover:text-gold transition-colors duration-200">
                {item.title}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-ink-muted transition-transform duration-300 ease-out flex-shrink-0 ${
                  isOpen ? 'rotate-180 text-navy' : ''
                }`}
              />
            </button>

            <div className={`landing-accordion-body ${isOpen ? 'is-open' : ''}`}>
              <div className="landing-accordion-inner">
                <div className="pt-2 pb-1 text-xs text-ink-muted leading-relaxed">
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
