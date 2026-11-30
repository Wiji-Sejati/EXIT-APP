import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export interface AccordionItem {
  id: string;
  title: string;
  content: React.ReactNode;
}

export interface AccordionProps {
  items: AccordionItem[];
  defaultOpenId?: string;
  className?: string;
}

export const Accordion: React.FC<AccordionProps> = ({
  items,
  defaultOpenId,
  className = '',
}) => {
  const [openId, setOpenId] = useState<string | null>(defaultOpenId || null);

  const toggle = (id: string) => {
    setOpenId(openId === id ? null : id);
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
              className="w-full flex items-center justify-between text-left gap-4 py-1.5 focus:outline-none group"
            >
              <span className="text-xs sm:text-sm font-semibold text-navy group-hover:text-gold transition-colors">
                {item.title}
              </span>
              <ChevronDown
                className={`w-4 h-4 text-ink-muted transition-transform duration-200 flex-shrink-0 ${
                  isOpen ? 'rotate-180 text-navy' : ''
                }`}
              />
            </button>

            {isOpen && (
              <div className="pt-2 pb-1 text-xs text-ink-muted leading-relaxed">
                {item.content}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
