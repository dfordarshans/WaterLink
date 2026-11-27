import { CalendarCheck, CheckCircle2, FileText, Inbox, Wallet } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader, StatCard, StatusBadge } from '@/components/common';
import { Badge, Button, DataTable } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/utils/constants';
import { formatCurrency } from '@/utils/formatters';

const DEMO_ENQUIRIES = [
  {
    id: 'ENQ-204',
    customer: 'Greenfield Residency',
    service: '12,000L Bulk Potable Tanker',
    location: 'Whitefield, Bengaluru',
    requestedDate: '28 Nov 2026',
    status: 'new',
  },
  {
    id: 'ENQ-201',
    customer: 'Apex Tech Park Block B',
    service: 'Industrial Water Supply AMC',
    location: 'Outer Ring Road',
    requestedDate: '30 Nov 2026',
    status: 'responded',
  },
];

export function ProviderDashboardPage() {
  const { user } = useAuth();

  return (
    <div className="space-y-6">
      <PageHeader
        title={user?.company || 'Provider Business Studio'}
        description="Provider workspace foundation — track enquiries, submit quotes, and manage scheduled water services."
        breadcrumbs={[{ label: 'Provider Studio' }, { label: 'Overview' }]}
        badge={<StatusBadge status={user?.verificationStatus || 'verified'} showIcon />}
        actions={
          <Link to={ROUTES.PROVIDER.ENQUIRIES}>
            <Button variant="primary" size="sm">
              Review Enquiries
            </Button>
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="New Enquiries" value="4" delta="2 Urgent" icon={Inbox} />
        <StatCard label="Pending Quotes" value="6" icon={FileText} />
        <StatCard label="Active Bookings" value="8" delta="Today: 3" deltaTone="positive" icon={CalendarCheck} />
        <StatCard label="Completed Jobs" value="112" icon={CheckCircle2} />
        <StatCard label="Monthly Revenue" value={formatCurrency(148500)} delta="+12% Demo" deltaTone="positive" icon={Wallet} />
      </div>

      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <h2 className="text-sm font-semibold text-[#172B3A]">Incoming Enquiries Preview</h2>
            <Badge variant="neutral">Mock Data</Badge>
          </div>
          <Link to={ROUTES.PROVIDER.ENQUIRIES} className="text-xs font-medium text-[#2495D0] hover:underline">
            Open Enquiries Queue
          </Link>
        </div>

        <DataTable
          data={DEMO_ENQUIRIES}
          columns={[
            { key: 'id', header: 'Enquiry ID', cellClassName: 'font-medium text-[#2495D0] tabular-nums' },
            { key: 'customer', header: 'Customer' },
            { key: 'service', header: 'Requirement' },
            { key: 'location', header: 'Location' },
            { key: 'requestedDate', header: 'Target Date' },
            {
              key: 'status',
              header: 'Status',
              render: (row) => <StatusBadge status={row.status} />,
            },
          ]}
        />
      </div>
    </div>
  );
}
