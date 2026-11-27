import { ChevronDown, LogOut, Settings, User } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { Dropdown } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { ROLES, ROUTES } from '@/utils/constants';
import { getInitials } from '@/utils/formatters';

export function UserMenu() {
  const navigate = useNavigate();
  const { user, role, logout } = useAuth();

  if (!user) return null;

  const profileRoute =
    role === ROLES.CUSTOMER
      ? ROUTES.CUSTOMER.PROFILE
      : role === ROLES.PROVIDER
        ? ROUTES.PROVIDER.PROFILE
        : ROUTES.ADMIN.SETTINGS;

  const settingsRoute =
    role === ROLES.CUSTOMER
      ? ROUTES.CUSTOMER.SETTINGS
      : role === ROLES.PROVIDER
        ? ROUTES.PROVIDER.SETTINGS
        : ROUTES.ADMIN.SETTINGS;

  return (
    <Dropdown
      align="right"
      trigger={() => (
        <button
          type="button"
          className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-2.5 py-1.5 text-left transition-colors hover:bg-slate-50"
        >
          <span className="flex h-7 w-7 items-center justify-center rounded-md bg-[#123B5D] text-xs font-semibold text-white">
            {getInitials(user.name)}
          </span>
          <span className="hidden max-w-[130px] sm:block">
            <span className="block truncate text-xs font-semibold text-[#172B3A]">
              {user.name}
            </span>
            <span className="block truncate text-[11px] text-[#64748B]">
              {user.accountType} (Demo)
            </span>
          </span>
          <ChevronDown className="h-3.5 w-3.5 text-[#64748B]" />
        </button>
      )}
    >
      {({ close }) => (
        <div className="w-56">
          <div className="border-b border-slate-100 px-3.5 py-2.5">
            <p className="truncate text-xs font-semibold text-[#172B3A]">{user.name}</p>
            <p className="truncate text-[11px] text-[#64748B]">{user.email}</p>
          </div>
          <div className="p-1">
            <button
              type="button"
              onClick={() => {
                close();
                navigate(profileRoute);
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[#172B3A] hover:bg-slate-50"
            >
              <User className="h-3.5 w-3.5 text-[#64748B]" />
              Profile
            </button>
            <button
              type="button"
              onClick={() => {
                close();
                navigate(settingsRoute);
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-[#172B3A] hover:bg-slate-50"
            >
              <Settings className="h-3.5 w-3.5 text-[#64748B]" />
              Settings
            </button>
          </div>
          <div className="border-t border-slate-100 p-1">
            <button
              type="button"
              onClick={() => {
                close();
                logout();
                navigate(ROUTES.PUBLIC.HOME);
              }}
              className="flex w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-red-600 hover:bg-red-50"
            >
              <LogOut className="h-3.5 w-3.5" />
              Exit Demo Account
            </button>
          </div>
        </div>
      )}
    </Dropdown>
  );
}
