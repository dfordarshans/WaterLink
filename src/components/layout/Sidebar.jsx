import { ChevronLeft, ChevronRight, ExternalLink, X } from 'lucide-react';
import { Link, NavLink } from 'react-router-dom';
import { WaterLinkLogo } from '@/components/common';
import { Badge } from '@/components/ui';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/utils/constants';

export function Sidebar({
  portalLabel,
  portalBadgeVariant = 'blue',
  navItems = [],
  collapsed = false,
  onToggleCollapse,
  mobileOpen = false,
  onCloseMobile,
}) {
  const renderNavContent = (isMobile = false) => (
    <div className="flex h-full flex-col bg-white">
      <div className="flex h-16 items-center justify-between border-b border-slate-200 px-4">
        <WaterLinkLogo compact={collapsed && !isMobile} />
        {isMobile ? (
          <button
            type="button"
            onClick={onCloseMobile}
            aria-label="Close sidebar"
            className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100"
          >
            <X className="h-4 w-4" />
          </button>
        ) : (
          <button
            type="button"
            onClick={onToggleCollapse}
            aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            className="hidden rounded-lg p-1.5 text-slate-400 hover:bg-slate-100 hover:text-[#172B3A] lg:inline-flex"
          >
            {collapsed ? (
              <ChevronRight className="h-4 w-4" />
            ) : (
              <ChevronLeft className="h-4 w-4" />
            )}
          </button>
        )}
      </div>

      {(!collapsed || isMobile) && (
        <div className="border-b border-slate-100 px-4 py-2.5">
          <Badge variant={portalBadgeVariant} className="w-full justify-center py-1">
            {portalLabel}
          </Badge>
        </div>
      )}

      <nav className="flex-1 space-y-1 overflow-y-auto px-2.5 py-3" aria-label={portalLabel}>
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.end}
              onClick={isMobile ? onCloseMobile : undefined}
              title={collapsed && !isMobile ? item.label : undefined}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                  isActive
                    ? 'bg-[#EDF7FC] text-[#123B5D]'
                    : 'text-[#64748B] hover:bg-slate-50 hover:text-[#172B3A]',
                  collapsed && !isMobile && 'justify-center px-2',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon
                    className={cn(
                      'h-4 w-4 shrink-0',
                      isActive ? 'text-[#2495D0]' : 'text-[#64748B]',
                    )}
                    aria-hidden="true"
                  />
                  {(!collapsed || isMobile) && <span className="truncate">{item.label}</span>}
                </>
              )}
            </NavLink>
          );
        })}
      </nav>

      <div className="border-t border-slate-100 p-3">
        <Link
          to={ROUTES.PUBLIC.HOME}
          onClick={isMobile ? onCloseMobile : undefined}
          className={cn(
            'flex items-center gap-2 rounded-lg border border-slate-200 bg-slate-50/70 px-3 py-2 text-xs font-medium text-[#172B3A] transition-colors hover:bg-slate-100',
            collapsed && !isMobile && 'justify-center px-2',
          )}
        >
          <ExternalLink className="h-3.5 w-3.5 shrink-0 text-[#2495D0]" />
          {(!collapsed || isMobile) && <span>Public Marketplace</span>}
        </Link>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          'hidden shrink-0 border-r border-slate-200 bg-white transition-all duration-200 lg:block',
          collapsed ? 'w-[72px]' : 'w-64',
        )}
      >
        <div className="sticky top-0 h-screen">{renderNavContent(false)}</div>
      </aside>

      {/* Mobile Drawer Sidebar */}
      {mobileOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div
            className="fixed inset-0 bg-[#0C2840]/40 backdrop-blur-[1px]"
            onClick={onCloseMobile}
            aria-hidden="true"
          />
          <aside className="relative z-10 h-full w-72 border-r border-slate-200 bg-white shadow-xl">
            {renderNavContent(true)}
          </aside>
        </div>
      )}
    </>
  );
}
