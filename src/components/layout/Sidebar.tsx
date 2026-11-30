import React from 'react';
import { NavLink, useLocation } from 'react-router-dom';
import {
  LayoutDashboard,
  Store,
  Briefcase,
  Tag,
  HandCoins,
  MessageSquareQuote,
  Clock,
  ShieldCheck,
  HelpCircle,
  Settings,
  X,
} from 'lucide-react';

interface SidebarProps {
  isOpen?: boolean;
  onClose?: () => void;
}

export const mainNavItems = [
  { label: 'Overview', path: '/app/overview', icon: LayoutDashboard },
  { label: 'Marketplace', path: '/app/marketplace', icon: Store },
  { label: 'Portfolio', path: '/app/portfolio', icon: Briefcase },
  { label: 'My Offers', path: '/app/offers', icon: Tag },
  { label: 'My Requests', path: '/app/requests', icon: HandCoins },
  { label: 'Negotiations', path: '/app/negotiations', icon: MessageSquareQuote },
  { label: 'Activity History', path: '/app/activity', icon: Clock },
  { label: 'Our Partners', path: '/app/partners', icon: ShieldCheck },
  { label: 'Help & Support', path: '/app/help', icon: HelpCircle },
];

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  const location = useLocation();

  return (
    <aside
      className={`
        fixed top-0 bottom-0 left-0 z-40 w-sidebar bg-navy text-white flex flex-col justify-between
        transition-transform duration-200 ease-in-out border-r border-navy-light
        ${isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}
      `}
    >
      <div className="flex flex-col flex-1 overflow-y-auto">
        {/* Header with Logo on Ivory Plate */}
        <div className="p-4 flex items-center justify-between border-b border-white/10">
          <div className="bg-ivory rounded-md px-3.5 py-2 flex items-center justify-center shadow-sm w-full">
            <img
              src="/logo-full.png"
              alt="EXIT - Early Investment Take Over"
              className="w-[124px] h-auto object-contain block"
            />
          </div>
          {onClose && (
            <button
              onClick={onClose}
              className="lg:hidden ml-2 p-1 text-white/70 hover:text-white rounded"
              aria-label="Tutup Menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="p-3 space-y-1 mt-2 flex-1">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`
                  flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-semibold transition-all relative
                  ${isActive
                    ? 'bg-navy-light text-gold'
                    : 'text-white/75 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                {/* Gold Active Accent Bar */}
                {isActive && (
                  <span className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-gold rounded-r" />
                )}
                <Icon className={`w-4 h-4 flex-shrink-0 ${isActive ? 'text-gold' : 'text-white/70'}`} />
                <span>{item.label}</span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: Profile & Settings */}
      <div className="p-3 border-t border-white/10">
        <NavLink
          to="/app/profile"
          onClick={onClose}
          className={`
            flex items-center gap-3 px-3 py-2.5 rounded-md text-xs font-semibold transition-all relative
            ${location.pathname === '/app/profile'
              ? 'bg-navy-light text-gold'
              : 'text-white/75 hover:text-white hover:bg-white/5'
            }
          `}
        >
          {location.pathname === '/app/profile' && (
            <span className="absolute left-0 top-1.5 bottom-1.5 w-1 bg-gold rounded-r" />
          )}
          <Settings className={`w-4 h-4 flex-shrink-0 ${location.pathname === '/app/profile' ? 'text-gold' : 'text-white/70'}`} />
          <span>Profile & Settings</span>
        </NavLink>
      </div>
    </aside>
  );
};
