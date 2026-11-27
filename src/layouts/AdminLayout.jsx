import {
  BarChart3,
  Building2,
  CalendarCheck,
  FolderTree,
  LayoutDashboard,
  Megaphone,
  Receipt,
  Settings,
  ShieldCheck,
  Users,
  Wrench,
} from 'lucide-react';
import { DashboardShell } from '@/components/layout/DashboardShell';
import { ROUTES } from '@/utils/constants';

const ADMIN_NAV = [
  { label: 'Overview', to: ROUTES.ADMIN.DASHBOARD, icon: LayoutDashboard, end: true },
  { label: 'Customers', to: ROUTES.ADMIN.CUSTOMERS, icon: Users },
  { label: 'Providers', to: ROUTES.ADMIN.PROVIDERS, icon: Building2 },
  { label: 'Verification', to: ROUTES.ADMIN.VERIFICATIONS, icon: ShieldCheck },
  { label: 'Bookings', to: ROUTES.ADMIN.BOOKINGS, icon: CalendarCheck },
  { label: 'Services', to: ROUTES.ADMIN.SERVICES, icon: Wrench },
  { label: 'Categories', to: ROUTES.ADMIN.CATEGORIES, icon: FolderTree },
  { label: 'Transactions', to: ROUTES.ADMIN.TRANSACTIONS, icon: Receipt },
  { label: 'Advertisements', to: ROUTES.ADMIN.ADVERTISEMENTS, icon: Megaphone },
  { label: 'Reports', to: ROUTES.ADMIN.REPORTS, icon: BarChart3 },
  { label: 'Settings', to: ROUTES.ADMIN.SETTINGS, icon: Settings },
];

export function AdminLayout() {
  return (
    <DashboardShell
      portalLabel="Admin Console"
      portalBadgeVariant="navy"
      navItems={ADMIN_NAV}
    />
  );
}
