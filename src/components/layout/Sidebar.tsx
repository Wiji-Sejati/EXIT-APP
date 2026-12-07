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
  isCollapsed?: boolean;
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

export const Sidebar: React.FC<SidebarProps> = ({
  isOpen = false,
  isCollapsed = false,
  onClose,
}) => {
  const location = useLocation();

  return (
    <aside
      className={`
        dash-sidebar-depth fixed top-0 bottom-0 left-0 z-40 flex flex-col justify-between border-r
        ${isCollapsed ? 'w-[240px] lg:w-[76px]' : 'w-[240px]'}
        ${isOpen ? 'translate-x-0 shadow-2xl' : '-translate-x-full lg:translate-x-0'}
      `}
    >
      <div className="flex flex-col flex-1 overflow-y-auto overflow-x-hidden">
        {/* Header Sidebar dengan Logo EXIT Versi Gelap di Atas Latar Ivory */}
        <div
          className={`h-topbar px-4 flex items-center border-b border-border flex-shrink-0 ${isCollapsed ? 'justify-between lg:justify-center lg:px-2' : 'justify-between'
            }`}
        >
          <div
            className={`flex items-center justify-center transition-all ${isCollapsed ? 'lg:hidden' : ''
              }`}
          >
            <img
              src="/logo-full.png"
              alt="EXIT - Early Investment Take Over"
              className="w-[124px] h-auto object-contain block"
            />
          </div>

          {isCollapsed && (
            <div
              className="hidden lg:flex w-10 h-10 rounded-md bg-surface border border-border items-center justify-center shadow-xs font-bold text-xs text-navy tracking-wider"
              title="EXIT — Early Investment Take Over"
            >
              EXIT
            </div>
          )}

          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="lg:hidden ml-2 p-1.5 text-ink-muted hover:text-navy hover:bg-beige/50 rounded-md transition-colors"
              aria-label="Tutup Menu"
            >
              <X className="w-5 h-5" />
            </button>
          )}
        </div>

        {/* Navigation Links */}
        <nav className="p-3 space-y-1.5 mt-2 flex-1" aria-label="Menu Utama">
          {mainNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;

            return (
              <NavLink
                key={item.path}
                to={item.path}
                onClick={onClose}
                className={`
                  dash-nav-item group relative flex items-center rounded-md text-xs font-semibold
                  ${isCollapsed ? 'px-3 py-2.5 lg:justify-center lg:px-0' : 'gap-3 px-3.5 py-2.5'}
                  ${isActive
                    ? 'bg-beige text-gold-active border border-gold/30 shadow-[0_2px_8px_rgba(201,162,77,0.14)]'
                    : 'text-ink-muted hover:text-navy hover:bg-beige/45 border border-transparent'
                  }
                `}
              >
                {isActive && (
                  <span
                    className={`absolute left-0 top-2 bottom-2 w-1 bg-gold rounded-r ${isCollapsed ? 'lg:top-2.5 lg:bottom-2.5' : ''
                      }`}
                  />
                )}
                <Icon
                  strokeWidth={1.85}
                  className={`w-[18px] h-[18px] flex-shrink-0 transition-colors ${isActive
                      ? 'text-gold-active'
                      : 'text-ink-muted group-hover:text-navy'
                    }`}
                />
                <span className={`truncate ${isCollapsed ? 'lg:hidden' : ''}`}>
                  {item.label}
                </span>

                {/* Tooltip hover saat mode ringkas desktop */}
                {isCollapsed && (
                  <span
                    role="tooltip"
                    className="hidden lg:group-hover:flex items-center absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2 bg-navy text-white text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-md whitespace-nowrap z-50 pointer-events-none"
                  >
                    {item.label}
                  </span>
                )}
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* Bottom Section: Profile & Settings */}
      <div className="p-3 border-t border-border">
        <NavLink
          to="/app/profile"
          onClick={onClose}
          className={`
            dash-nav-item group relative flex items-center rounded-md text-xs font-semibold
            ${isCollapsed ? 'px-3 py-2.5 lg:justify-center lg:px-0' : 'gap-3 px-3.5 py-2.5'}
            ${location.pathname === '/app/profile'
              ? 'bg-beige text-gold-active border border-gold/30 shadow-[0_2px_8px_rgba(201,162,77,0.14)]'
              : 'text-ink-muted hover:text-navy hover:bg-beige/45 border border-transparent'
            }
          `}
        >
          {location.pathname === '/app/profile' && (
            <span className="absolute left-0 top-2 bottom-2 w-1 bg-gold rounded-r" />
          )}
          <Settings
            strokeWidth={1.85}
            className={`w-[18px] h-[18px] flex-shrink-0 transition-colors ${location.pathname === '/app/profile'
                ? 'text-gold-active'
                : 'text-ink-muted group-hover:text-navy'
              }`}
          />
          <span className={`truncate ${isCollapsed ? 'lg:hidden' : ''}`}>
            Profile & Settings
          </span>

          {isCollapsed && (
            <span
              role="tooltip"
              className="hidden lg:group-hover:flex items-center absolute left-[calc(100%+10px)] top-1/2 -translate-y-1/2 bg-navy text-white text-[11px] font-semibold px-2.5 py-1 rounded-md shadow-md whitespace-nowrap z-50 pointer-events-none"
            >
              Profile & Settings
            </span>
          )}
        </NavLink>
      </div>
    </aside>
  );
};
