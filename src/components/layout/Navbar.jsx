import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { RoleSwitcher, UserMenu, WaterLinkLogo } from '@/components/common';
import { Button } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/utils/cn';
import { ROLES, ROUTES } from '@/utils/constants';

const PUBLIC_NAV_LINKS = [
  { label: 'Home', to: ROUTES.PUBLIC.HOME, end: true },
  { label: 'Explore Services', to: ROUTES.PUBLIC.SERVICES },
  { label: 'Find Providers', to: ROUTES.PUBLIC.PROVIDERS },
  { label: 'How It Works', to: ROUTES.PUBLIC.HOW_IT_WORKS },
  { label: 'About', to: ROUTES.PUBLIC.ABOUT },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navigate = useNavigate();
  const { isAuthenticated, role, switchDemoRole } = useAuth();

  const handleRequestService = () => {
    setMobileOpen(false);
    if (role !== ROLES.CUSTOMER) {
      switchDemoRole(ROLES.CUSTOMER);
    }
    navigate(ROUTES.CUSTOMER.REQUESTS);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/95 backdrop-blur-sm">
      {/* Subtle Demo Role Bar */}
      <div className="border-b border-slate-100 bg-[#F5F8FA]">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 sm:px-6 lg:px-8">
          <p className="text-[11px] font-medium text-[#64748B]">
            WaterLink Interactive Frontend Demo — switch roles to preview every workspace:
          </p>
          <RoleSwitcher compact />
        </div>
      </div>

      {/* Main Sticky Header */}
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-8">
          <WaterLinkLogo />

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Main navigation">
            {PUBLIC_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-2 text-sm font-medium transition-colors',
                    isActive
                      ? 'bg-[#EDF7FC] text-[#123B5D]'
                      : 'text-[#64748B] hover:bg-slate-50 hover:text-[#172B3A]',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>

        <div className="hidden items-center gap-2.5 lg:flex">
          {isAuthenticated ? (
            <>
              <UserMenu />
              <Button variant="primary" size="sm" onClick={handleRequestService}>
                Request a Service
              </Button>
            </>
          ) : (
            <>
              <Link to={ROUTES.PUBLIC.LOGIN}>
                <Button variant="ghost" size="sm">
                  Login
                </Button>
              </Link>
              <Link to={ROUTES.PUBLIC.REGISTER}>
                <Button variant="outline" size="sm">
                  Register
                </Button>
              </Link>
              <Button variant="primary" size="sm" onClick={handleRequestService}>
                Request a Service
              </Button>
            </>
          )}
        </div>

        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          aria-expanded={mobileOpen}
          className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-slate-200 text-[#172B3A] hover:bg-slate-50 lg:hidden"
        >
          {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
            {PUBLIC_NAV_LINKS.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setMobileOpen(false)}
                className={({ isActive }) =>
                  cn(
                    'rounded-lg px-3 py-2.5 text-sm font-medium',
                    isActive
                      ? 'bg-[#EDF7FC] text-[#123B5D]'
                      : 'text-[#172B3A] hover:bg-slate-50',
                  )
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <div className="mt-4 flex flex-col gap-2 border-t border-slate-100 pt-4">
            <div className="grid grid-cols-2 gap-2">
              <Link to={ROUTES.PUBLIC.LOGIN} onClick={() => setMobileOpen(false)}>
                <Button variant="outline" size="sm" className="w-full">
                  Login
                </Button>
              </Link>
              <Link to={ROUTES.PUBLIC.REGISTER} onClick={() => setMobileOpen(false)}>
                <Button variant="outline" size="sm" className="w-full">
                  Register
                </Button>
              </Link>
            </div>
            <Button variant="primary" size="md" className="w-full" onClick={handleRequestService}>
              Request a Service
            </Button>
          </div>
        </div>
      )}
    </header>
  );
}
