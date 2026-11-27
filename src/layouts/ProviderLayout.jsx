import {
  Building2,
  Calendar,
  CalendarCheck,
  CreditCard,
  FileText,
  Inbox,
  LayoutDashboard,
  Settings,
  Star,
  Wallet,
  Wrench,
} from 'lucide-react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { ROUTES } from '@/utils/constants';

const PROVIDER_NAV = [
  { label: 'Overview', to: ROUTES.PROVIDER.DASHBOARD, icon: LayoutDashboard, end: true },
  { label: 'Enquiries', to: ROUTES.PROVIDER.ENQUIRIES, icon: Inbox },
  { label: 'Quotations', to: ROUTES.PROVIDER.QUOTES, icon: FileText },
  { label: 'Bookings', to: ROUTES.PROVIDER.BOOKINGS, icon: CalendarCheck },
  { label: 'Calendar', to: ROUTES.PROVIDER.CALENDAR, icon: Calendar },
  { label: 'Services', to: ROUTES.PROVIDER.SERVICES, icon: Wrench },
  { label: 'Business Profile', to: ROUTES.PROVIDER.PROFILE, icon: Building2 },
  { label: 'Reviews', to: ROUTES.PROVIDER.REVIEWS, icon: Star },
  { label: 'Earnings', to: ROUTES.PROVIDER.EARNINGS, icon: Wallet },
  { label: 'Subscription', to: ROUTES.PROVIDER.SUBSCRIPTION, icon: CreditCard },
  { label: 'Settings', to: ROUTES.PROVIDER.SETTINGS, icon: Settings },
];

export function ProviderLayout() {
  return (
    <DashboardShell
      portalLabel="Provider Studio"
      portalBadgeVariant="aqua"
      navItems={PROVIDER_NAV}
    />
  );
}
