import { CalendarCheck, CheckCircle2, ClipboardList, FileText, PlusCircle } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader, StatCard } from '@/components/common';
import { BookingCard } from '@/components/domain/BookingCard';
import { QuoteCard } from '@/components/domain/QuoteCard';
import { Badge, Button } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { ROUTES } from '@/utils/constants';
import { getTimeGreeting } from '@/utils/formatters';

const DEMO_BOOKING = {
  id: 'WL-BK-1042',
  serviceName: 'Underground Sump & Overhead Tank Sanitization',
  providerName: 'HydroGuard Tank & Sump Hygiene',
  amount: 1850,
  status: 'upcoming',
  scheduledDate: '2026-11-28',
  location: 'Greenfield Residency, Whitefield, Bengaluru',
};

const DEMO_QUOTE = {
  id: 'QT-409',
  providerName: 'AquaPure Infrastructure & Tankers',
  verificationStatus: 'verified',
  providerRating: 4.8,
  status: 'pending',
  totalPrice: 1350,
  estimatedDuration: '2 hours dispatch window',
  summary: '6,000L FSSAI-compliant drinking water tanker delivery including hose extension.',
};

export function CustomerDashboardPage() {
  const { user } = useAuth();
  const firstName = user?.name?.split(' ')[0] || 'Customer';

  return (
    <div className="space-y-6">
      <PageHeader
        title={`${getTimeGreeting()}, ${firstName}.`}
        description="Customer workspace foundation — manage water service requests, compare quotes, and track bookings."
        breadcrumbs={[{ label: 'Customer Portal' }, { label: 'Dashboard' }]}
        badge={<Badge variant="blue">Stage 1 Shell</Badge>}
        actions={
          <Link to={ROUTES.CUSTOMER.REQUESTS}>
            <Button variant="primary" size="sm">
              <PlusCircle className="h-4 w-4" />
              New Service Request
            </Button>
          </Link>
        }
      />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard label="Active Bookings" value="2" delta="1 Tomorrow" icon={CalendarCheck} />
        <StatCard label="Pending Quotations" value="3" delta="Ready to compare" deltaTone="positive" icon={FileText} />
        <StatCard label="Open Requests" value="1" helper="Water Tanker" icon={ClipboardList} />
        <StatCard label="Completed Services" value="14" helper="Last 12 months (Demo)" icon={CheckCircle2} />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#172B3A]">Recent Booking Preview</h2>
            <Link to={ROUTES.CUSTOMER.BOOKINGS} className="text-xs font-medium text-[#2495D0] hover:underline">
              View all bookings
            </Link>
          </div>
          <BookingCard booking={DEMO_BOOKING} detailHref="/customer/bookings/WL-BK-1042" />
        </div>

        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#172B3A]">Recent Quotation Preview</h2>
            <Link to={ROUTES.CUSTOMER.QUOTES} className="text-xs font-medium text-[#2495D0] hover:underline">
              Compare quotes
            </Link>
          </div>
          <QuoteCard quote={DEMO_QUOTE} />
        </div>
      </div>
    </div>
  );
}
