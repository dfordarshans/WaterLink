import { useState } from 'react';
import { Menu } from 'lucide-react';
import { Outlet } from 'react-router-dom';
import {
  NotificationDropdown,
  RoleSwitcher,
  SearchBar,
  UserMenu,
} from '@/components/common';
import { Sidebar } from './Sidebar';

export function DashboardShell({ portalLabel, portalBadgeVariant, navItems }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <div className="flex min-h-screen bg-[#F5F8FA]">
      <Sidebar
        portalLabel={portalLabel}
        portalBadgeVariant={portalBadgeVariant}
        navItems={navItems}
        collapsed={collapsed}
        onToggleCollapse={() => setCollapsed((prev) => !prev)}
        mobileOpen={mobileOpen}
        onCloseMobile={() => setMobileOpen(false)}
      />

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Top Utility Header */}
        <header className="sticky top-0 z-30 border-b border-slate-200 bg-white/95 backdrop-blur-sm">
          <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
            <div className="flex min-w-0 flex-1 items-center gap-3">
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Open workspace navigation"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-slate-200 text-[#172B3A] hover:bg-slate-50 lg:hidden"
              >
                <Menu className="h-4.5 w-4.5" />
              </button>

              <div className="hidden max-w-md flex-1 sm:block">
                <SearchBar placeholder="Search services, providers, or categories..." />
              </div>
            </div>

            <div className="flex shrink-0 items-center gap-2.5">
              <div className="hidden xl:block">
                <RoleSwitcher compact />
              </div>
              <NotificationDropdown />
              <UserMenu />
            </div>
          </div>

          <div className="flex items-center justify-between gap-2 border-t border-slate-100 bg-[#F5F8FA] px-4 py-1.5 sm:px-6 xl:hidden">
            <span className="text-[11px] font-medium text-[#64748B]">Demo Switcher:</span>
            <RoleSwitcher compact />
          </div>
        </header>

        <main className="flex-1 px-4 py-6 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
