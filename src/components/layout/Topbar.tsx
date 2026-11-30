import React, { useState } from 'react';
import { Menu, Bell, User, CheckCircle2, ChevronDown, LogOut } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { getUserProfile, logoutUser } from '@/services/userService';

export interface TopbarProps {
  onOpenMobileMenu: () => void;
  title: string;
  subtitle?: string;
}

export const Topbar: React.FC<TopbarProps> = ({
  onOpenMobileMenu,
  title,
  subtitle,
}) => {
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const navigate = useNavigate();
  const user = getUserProfile();

  const handleLogout = () => {
    logoutUser();
    navigate('/login');
  };

  return (
    <header className="h-topbar bg-surface border-b border-border sticky top-0 z-30 px-4 md:px-8 flex items-center justify-between">
      {/* Sisi Kiri: Judul Halaman + Subteks (Tanpa breadcrumb "Platform /") */}
      <div className="flex items-center gap-3 min-w-0">
        <button
          onClick={onOpenMobileMenu}
          className="lg:hidden p-2 text-ink-muted hover:text-navy rounded-md hover:bg-ivory flex-shrink-0"
          aria-label="Buka Menu"
        >
          <Menu className="w-5 h-5" />
        </button>

        <div className="min-w-0">
          <h1 className="text-sm md:text-base font-bold text-navy leading-tight truncate">
            {title}
          </h1>
          {subtitle && (
            <p className="text-[11px] md:text-xs text-ink-muted leading-tight truncate hidden sm:block mt-0.5">
              {subtitle}
            </p>
          )}
        </div>
      </div>

      {/* Sisi Kanan: Notifikasi + Dropdown "Investor" */}
      <div className="flex items-center gap-3 md:gap-4 flex-shrink-0">
        {/* Ikon Notifikasi dengan dot gold */}
        <button
          className="relative p-2 text-ink-muted hover:text-navy rounded-full hover:bg-ivory transition-colors"
          title="Notifikasi"
        >
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-gold"></span>
        </button>

        {/* Dropdown Profil "Investor" */}
        <div className="relative">
          <button
            onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
            className="flex items-center gap-2.5 p-1.5 md:px-3 md:py-1.5 rounded-full md:rounded-md hover:bg-ivory border border-transparent md:border-border transition-colors text-left"
          >
            <div className="w-8 h-8 rounded-full bg-navy text-gold flex items-center justify-center font-bold text-xs flex-shrink-0">
              <User className="w-4 h-4" />
            </div>
            <div className="hidden md:block">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold text-navy leading-none">Investor</span>
                {user.verified && <CheckCircle2 className="w-3.5 h-3.5 text-status-success flex-shrink-0" />}
              </div>
              <span className="text-[11px] text-ink-muted leading-tight truncate block max-w-[120px]">
                {user.name}
              </span>
            </div>
            <ChevronDown className="w-3.5 h-3.5 text-ink-muted hidden md:block" />
          </button>

          {profileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-60 bg-surface rounded-md shadow-lg border border-border py-2 z-50">
              <div className="px-4 py-2 border-b border-border">
                <p className="text-xs font-bold text-navy">{user.name}</p>
                <p className="text-[11px] text-ink-muted truncate">{user.email}</p>
                {user.verified && (
                  <div className="mt-1.5 inline-flex items-center gap-1 px-2 py-0.5 rounded text-[10px] font-medium bg-status-success-bg text-status-success">
                    <CheckCircle2 className="w-3 h-3" />
                    Investor Terverifikasi
                  </div>
                )}
              </div>

              <div className="py-1">
                <button
                  onClick={() => {
                    setProfileDropdownOpen(false);
                    navigate('/app/profile');
                  }}
                  className="w-full text-left px-4 py-2 text-xs text-ink hover:bg-ivory hover:text-navy flex items-center gap-2 transition-colors"
                >
                  <User className="w-3.5 h-3.5 text-navy" />
                  Profil Saya
                </button>
              </div>

              <div className="border-t border-border pt-1">
                <button
                  onClick={handleLogout}
                  className="w-full text-left px-4 py-2 text-xs text-status-error hover:bg-status-error-bg flex items-center gap-2 transition-colors"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Keluar (Logout)
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
