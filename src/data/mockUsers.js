import { ROLES } from '@/utils/constants';

export const DEMO_USERS = {
  [ROLES.CUSTOMER]: {
    id: 'usr-cust-1',
    name: 'Darshan Kulkarni',
    email: 'darshan.demo@waterlink.example',
    phone: '+91 98201 44210',
    role: ROLES.CUSTOMER,
    accountType: 'Customer',
    city: 'Bengaluru',
    company: 'Greenfield Residency Welfare Assoc.',
    isDemo: true,
  },
  [ROLES.PROVIDER]: {
    id: 'usr-prov-1',
    name: 'Aarav Mehta',
    email: 'aarav.hydro@waterlink.example',
    phone: '+91 98450 77321',
    role: ROLES.PROVIDER,
    accountType: 'Service Provider',
    providerId: 'prov-1',
    company: 'AquaPure Infrastructure & Tankers',
    verificationStatus: 'verified',
    city: 'Bengaluru',
    isDemo: true,
  },
  [ROLES.ADMIN]: {
    id: 'usr-admin-1',
    name: 'Meera Nair',
    email: 'ops.admin@waterlink.example',
    phone: '+91 99001 11882',
    role: ROLES.ADMIN,
    accountType: 'Platform Operations',
    city: 'Bengaluru',
    isDemo: true,
  },
};

export const DEMO_ACCOUNTS_LIST = [
  {
    role: ROLES.CUSTOMER,
    label: 'Customer Demo',
    description: 'Request services, compare quotes, and track bookings',
    user: DEMO_USERS[ROLES.CUSTOMER],
  },
  {
    role: ROLES.PROVIDER,
    label: 'Provider Demo',
    description: 'Respond to enquiries, issue quotes, manage jobs & earnings',
    user: DEMO_USERS[ROLES.PROVIDER],
  },
  {
    role: ROLES.ADMIN,
    label: 'Admin Demo',
    description: 'Verify providers, manage categories, bookings & platform ops',
    user: DEMO_USERS[ROLES.ADMIN],
  },
];
