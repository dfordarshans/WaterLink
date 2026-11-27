import {
  Bookmark,
  CalendarCheck,
  Compass,
  FileText,
  LayoutDashboard,
  MapPin,
  PlusCircle,
  Settings,
  User,
} from 'lucide-react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { ROUTES } from '@/utils/constants';

const CUSTOMER_NAV = [
  { label: 'Dashboard', to: ROUTES.CUSTOMER.DASHBOARD, icon: LayoutDashboard, end: true },
  { label: 'Discover Services', to: ROUTES.CUSTOMER.SERVICES, icon: Compass },
  { label: 'My Requests', to: ROUTES.CUSTOMER.REQUESTS, icon: PlusCircle },
  { label: 'Quotations', to: ROUTES.CUSTOMER.QUOTES, icon: FileText },
  { label: 'Bookings', to: ROUTES.CUSTOMER.BOOKINGS, icon: CalendarCheck },
  { label: 'Favorites', to: ROUTES.CUSTOMER.FAVORITES, icon: Bookmark },
  { label: 'Addresses', to: ROUTES.CUSTOMER.ADDRESSES, icon: MapPin },
  { label: 'Profile', to: ROUTES.CUSTOMER.PROFILE, icon: User },
  { label: 'Settings', to: ROUTES.CUSTOMER.SETTINGS, icon: Settings },
];

export function CustomerLayout() {
  return (
    <DashboardShell
      portalLabel="Customer Portal"
      portalBadgeVariant="blue"
      navItems={CUSTOMER_NAV}
    />
  );
}
