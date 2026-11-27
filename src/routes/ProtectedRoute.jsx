import { Lock, ArrowRight } from 'lucide-react';
import { Link, Outlet, useNavigate } from 'react-router-dom';
import { Button, Card } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { ROLES, ROUTES } from '@/utils/constants';

const ROLE_LABELS = {
  [ROLES.CUSTOMER]: 'Customer Demo',
  [ROLES.PROVIDER]: 'Provider Demo',
  [ROLES.ADMIN]: 'Admin Demo',
};

export function ProtectedRoute({ allowedRole }) {
  const { role, switchDemoRole } = useAuth();
  const navigate = useNavigate();

  if (role === allowedRole) {
    return <Outlet />;
  }

  const label = ROLE_LABELS[allowedRole] || 'Authorized Demo';

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#F5F8FA] px-4 py-12">
      <Card className="w-full max-w-md p-6 sm:p-8">
        <div className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl bg-[#EDF7FC] text-[#123B5D]">
          <Lock className="h-5 w-5" aria-hidden="true" />
        </div>
        <h1 className="text-lg font-semibold text-[#172B3A]">
          {label} Workspace Required
        </h1>
        <p className="mt-1.5 text-sm leading-relaxed text-[#64748B]">
          This route is protected by WaterLink&apos;s simulated frontend route guard. Switch
          your active demo role to <span className="font-medium text-[#172B3A]">{label}</span>{' '}
          to enter this workspace.
        </p>

        <div className="mt-6 flex flex-col gap-2.5 sm:flex-row">
          <Button
            variant="primary"
            className="flex-1"
            onClick={() => {
              switchDemoRole(allowedRole);
            }}
          >
            Enter {label}
            <ArrowRight className="h-4 w-4" />
          </Button>
          <Link to={ROUTES.PUBLIC.HOME} className="flex-1">
            <Button
              variant="outline"
              className="w-full"
              onClick={() => navigate(ROUTES.PUBLIC.HOME)}
            >
              Back to Home
            </Button>
          </Link>
        </div>
      </Card>
    </div>
  );
}
