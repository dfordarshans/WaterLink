import { Building2, ShieldCheck, User, Globe } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/utils/cn';
import { ROLES } from '@/utils/constants';

const ROLE_OPTIONS = [
  { id: ROLES.GUEST, label: 'Public', icon: Globe },
  { id: ROLES.CUSTOMER, label: 'Customer Demo', icon: User },
  { id: ROLES.PROVIDER, label: 'Provider Demo', icon: Building2 },
  { id: ROLES.ADMIN, label: 'Admin Demo', icon: ShieldCheck },
];

export function RoleSwitcher({ compact = false, className }) {
  const navigate = useNavigate();
  const { role, switchDemoRole } = useAuth();

  const handleSelect = (nextRole) => {
    const targetRoute = switchDemoRole(nextRole);
    navigate(targetRoute);
  };

  return (
    <div
      className={cn(
        'inline-flex flex-wrap items-center gap-1 rounded-lg border border-slate-200 bg-slate-50 p-1',
        className,
      )}
      role="group"
      aria-label="Demo role switcher"
    >
      {ROLE_OPTIONS.map((opt) => {
        const Icon = opt.icon;
        const active = role === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            onClick={() => handleSelect(opt.id)}
            className={cn(
              'inline-flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition-colors',
              active
                ? 'bg-[#123B5D] text-white shadow-xs'
                : 'text-[#64748B] hover:bg-white hover:text-[#172B3A]',
            )}
          >
            <Icon className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{compact ? opt.label.replace(' Demo', '') : opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}
