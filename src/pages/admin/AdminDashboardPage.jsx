import { Building2, CalendarCheck, ShieldCheck, Users, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader, StatCard, StatusBadge } from '@/components/common';
import { Badge, Button, DataTable } from '@/components/ui';
import { mockApi } from '@/services/mockApi';
import { ROUTES } from '@/utils/constants';
import { formatCurrency } from '@/utils/formatters';

export function AdminDashboardPage() {
  const providers = mockApi.getProviders();

  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform Operations Overview"
        description="Admin console foundation — oversee verification queues, marketplace categories, bookings, and platform metrics."
        breadcrumbs={[{ label: 'Admin Console' }, { label: 'Overview' }]}
        badge={<Badge variant="navy">Stage 1 Console Shell</Badge>}
        actions={
          <Link to={ROUTES.ADMIN.VERIFICATIONS}>
            <Button variant="primary" size="sm">
              <ShieldCheck className="h-4 w-4" />
              Verification Queue
            </Button>
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Total Customers" value="1,284" delta="+6.4% MoM" deltaTone="positive" icon={Users} />
        <StatCard label="Active Providers" value="386" helper="19 pending verification" icon={Building2} />
        <StatCard label="Total Bookings" value="2,940" delta="94% completion" deltaTone="positive" icon={CalendarCheck} />
        <StatCard label="Gross Booking Value" value={formatCurrency(4280000)} helper="Demo aggregate" icon={Wallet} />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h2 className="text-sm font-semibold text-[#172B3A]">Provider Directory Snapshot</h2>
          <Link to={ROUTES.ADMIN.PROVIDERS} className="text-xs font-medium text-[#2495D0] hover:underline">
            Manage all providers
          </Link>
        </div>

        <DataTable
          data={providers.slice(0, 4)}
          columns={[
            { key: 'name', header: 'Business Name', cellClassName: 'font-medium' },
            { key: 'categoryName', header: 'Category' },
            { key: 'location', header: 'Location' },
            {
              key: 'subscriptionTier',
              header: 'Plan',
              render: (row) => <Badge variant="neutral">{row.subscriptionTier}</Badge>,
            },
            {
              key: 'verificationStatus',
              header: 'Verification',
              render: (row) => <StatusBadge status={row.verificationStatus} showIcon />,
            },
          ]}
        />
      </div>
    </div>
  );
}
