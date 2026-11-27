import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { LoadingState } from '@/components/common';
import { StagePlaceholderPage } from '@/components/common/StagePlaceholderPage';
import { AdminLayout } from '@/layouts/AdminLayout';
import { CustomerLayout } from '@/layouts/CustomerLayout';
import { ProviderLayout } from '@/layouts/ProviderLayout';
import { PublicLayout } from '@/layouts/PublicLayout';
import { ProtectedRoute } from '@/routes/ProtectedRoute';
import { ROLES, ROUTES } from '@/utils/constants';

const HomePage = lazy(() =>
  import('@/pages/public/HomePage').then((m) => ({ default: m.HomePage })),
);
const NotFoundPage = lazy(() =>
  import('@/pages/public/NotFoundPage').then((m) => ({ default: m.NotFoundPage })),
);
const CustomerDashboardPage = lazy(() =>
  import('@/pages/customer/CustomerDashboardPage').then((m) => ({
    default: m.CustomerDashboardPage,
  })),
);
const ProviderDashboardPage = lazy(() =>
  import('@/pages/provider/ProviderDashboardPage').then((m) => ({
    default: m.ProviderDashboardPage,
  })),
);
const AdminDashboardPage = lazy(() =>
  import('@/pages/admin/AdminDashboardPage').then((m) => ({
    default: m.AdminDashboardPage,
  })),
);

function PublicShellWrapper({ children }) {
  return (
    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">{children}</div>
  );
}

export function AppRouter() {
  return (
    <BrowserRouter>
      <Suspense
        fallback={
          <div className="mx-auto max-w-5xl p-8">
            <LoadingState label="Loading WaterLink route..." rows={4} />
          </div>
        }
      >
        <Routes>
          {/* A. PUBLIC WEBSITE */}
          <Route element={<PublicLayout />}>
            <Route index element={<HomePage />} />
            <Route
              path={ROUTES.PUBLIC.SERVICES}
              element={
                <PublicShellWrapper>
                  <StagePlaceholderPage
                    title="Explore Water Services"
                    description="Marketplace discovery with category, price, rating, verification, and availability filters."
                    stage="Stage 2 — Public Website"
                    breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Explore Services' }]}
                    plannedFeatures={[
                      'Search & location filtering',
                      'Category, price, rating & verified filters',
                      'Grid/List toggle & sort controls',
                      'Empty state & Request Quote trigger',
                    ]}
                  />
                </PublicShellWrapper>
              }
            />
            <Route
              path={ROUTES.PUBLIC.CATEGORY}
              element={
                <PublicShellWrapper>
                  <StagePlaceholderPage
                    title="Service Category Details"
                    description="Data-driven category page with sub-services, local providers, and FAQs."
                    stage="Stage 2 — Public Website"
                    breadcrumbs={[
                      { label: 'Home', to: '/' },
                      { label: 'Services', to: '/services' },
                      { label: 'Category Detail' },
                    ]}
                  />
                </PublicShellWrapper>
              }
            />
            <Route
              path={ROUTES.PUBLIC.PROVIDERS}
              element={
                <PublicShellWrapper>
                  <StagePlaceholderPage
                    title="Find Water Service Providers"
                    description="Directory of verified and verification-pending water contractors, suppliers, and labs."
                    stage="Stage 2 — Public Website"
                    breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Find Providers' }]}
                  />
                </PublicShellWrapper>
              }
            />
            <Route
              path={ROUTES.PUBLIC.PROVIDER_PROFILE}
              element={
                <PublicShellWrapper>
                  <StagePlaceholderPage
                    title="Provider Business Profile"
                    description="Detailed provider profile with service list, pricing, certifications, reviews, and sticky quote panel."
                    stage="Stage 2 — Public Website"
                    breadcrumbs={[
                      { label: 'Home', to: '/' },
                      { label: 'Providers', to: '/providers' },
                      { label: 'Profile' },
                    ]}
                  />
                </PublicShellWrapper>
              }
            />
            <Route
              path={ROUTES.PUBLIC.HOW_IT_WORKS}
              element={
                <PublicShellWrapper>
                  <StagePlaceholderPage
                    title="How WaterLink Works"
                    description="Four-step process from submitting water requirements to comparing quotes and tracking completion."
                    stage="Stage 2 — Public Website"
                    breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'How It Works' }]}
                  />
                </PublicShellWrapper>
              }
            />
            <Route
              path={ROUTES.PUBLIC.ABOUT}
              element={
                <PublicShellWrapper>
                  <StagePlaceholderPage
                    title="About WaterLink"
                    description="Our mission to organize residential, commercial, and industrial water infrastructure services."
                    stage="Stage 2 — Public Website"
                    breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'About' }]}
                  />
                </PublicShellWrapper>
              }
            />
            <Route
              path={ROUTES.PUBLIC.CONTACT}
              element={
                <PublicShellWrapper>
                  <StagePlaceholderPage
                    title="Contact & Support"
                    description="Reach WaterLink demo customer support and provider onboarding assistance."
                    stage="Stage 2 — Public Website"
                    breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Contact' }]}
                  />
                </PublicShellWrapper>
              }
            />
            <Route
              path={ROUTES.PUBLIC.LOGIN}
              element={
                <PublicShellWrapper>
                  <StagePlaceholderPage
                    title="Sign In to WaterLink"
                    description="Demo authentication screen with Customer, Provider, and Admin quick-login presets."
                    stage="Stage 2 — Public Website"
                    breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Login' }]}
                  />
                </PublicShellWrapper>
              }
            />
            <Route
              path={ROUTES.PUBLIC.REGISTER}
              element={
                <PublicShellWrapper>
                  <StagePlaceholderPage
                    title="Create a WaterLink Demo Account"
                    description="Register as a Customer, Service Provider, or Business account (simulated frontend state)."
                    stage="Stage 2 — Public Website"
                    breadcrumbs={[{ label: 'Home', to: '/' }, { label: 'Register' }]}
                  />
                </PublicShellWrapper>
              }
            />
            <Route path="*" element={<NotFoundPage />} />
          </Route>

          {/* B. CUSTOMER APPLICATION */}
          <Route element={<ProtectedRoute allowedRole={ROLES.CUSTOMER} />}>
            <Route path="/customer" element={<CustomerLayout />}>
              <Route index element={<CustomerDashboardPage />} />
              <Route
                path="services"
                element={
                  <StagePlaceholderPage
                    title="Discover Services"
                    description="Browse water services and request quotations directly from your customer portal."
                    stage="Stage 3 — Customer Experience"
                    backTo={ROUTES.CUSTOMER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Customer', to: ROUTES.CUSTOMER.DASHBOARD },
                      { label: 'Discover Services' },
                    ]}
                  />
                }
              />
              <Route
                path="requests"
                element={
                  <StagePlaceholderPage
                    title="My Service Requests"
                    description="Multi-step dynamic service request wizard adapted to Water Tanker, Plumbing, Borewell, and RO services."
                    stage="Stage 3 — Customer Experience"
                    backTo={ROUTES.CUSTOMER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Customer', to: ROUTES.CUSTOMER.DASHBOARD },
                      { label: 'My Requests' },
                    ]}
                    plannedFeatures={[
                      '7-step guided request creation',
                      'Dynamic category-specific fields',
                      'Zod + React Hook Form validation',
                      'LocalStorage request persistence',
                    ]}
                  />
                }
              />
              <Route
                path="quotes"
                element={
                  <StagePlaceholderPage
                    title="Quotations Comparison"
                    description="Compare received provider quotes side-by-side, inspect terms, and accept or decline."
                    stage="Stage 3 — Customer Experience"
                    backTo={ROUTES.CUSTOMER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Customer', to: ROUTES.CUSTOMER.DASHBOARD },
                      { label: 'Quotations' },
                    ]}
                  />
                }
              />
              <Route
                path="bookings"
                element={
                  <StagePlaceholderPage
                    title="My Bookings"
                    description="Filter All, Upcoming, In Progress, Completed, and Cancelled bookings."
                    stage="Stage 3 — Customer Experience"
                    backTo={ROUTES.CUSTOMER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Customer', to: ROUTES.CUSTOMER.DASHBOARD },
                      { label: 'Bookings' },
                    ]}
                  />
                }
              />
              <Route
                path="bookings/:bookingId"
                element={
                  <StagePlaceholderPage
                    title="Booking Details & Timeline"
                    description="7-stage service progress timeline, provider details, quotation summary, and support."
                    stage="Stage 3 — Customer Experience"
                    backTo={ROUTES.CUSTOMER.BOOKINGS}
                    backLabel="Back to Bookings"
                    breadcrumbs={[
                      { label: 'Customer', to: ROUTES.CUSTOMER.DASHBOARD },
                      { label: 'Bookings', to: ROUTES.CUSTOMER.BOOKINGS },
                      { label: 'Booking Detail' },
                    ]}
                  />
                }
              />
              <Route
                path="favorites"
                element={
                  <StagePlaceholderPage
                    title="Saved Providers"
                    description="Quick access to your bookmarked water suppliers and technicians."
                    stage="Stage 3 — Customer Experience"
                    backTo={ROUTES.CUSTOMER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Customer', to: ROUTES.CUSTOMER.DASHBOARD },
                      { label: 'Favorites' },
                    ]}
                  />
                }
              />
              <Route
                path="addresses"
                element={
                  <StagePlaceholderPage
                    title="Service Addresses"
                    description="Manage residential, apartment society, and site delivery addresses."
                    stage="Stage 3 — Customer Experience"
                    backTo={ROUTES.CUSTOMER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Customer', to: ROUTES.CUSTOMER.DASHBOARD },
                      { label: 'Addresses' },
                    ]}
                  />
                }
              />
              <Route
                path="profile"
                element={
                  <StagePlaceholderPage
                    title="Customer Profile"
                    description="Manage contact information and account preferences."
                    stage="Stage 3 — Customer Experience"
                    backTo={ROUTES.CUSTOMER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Customer', to: ROUTES.CUSTOMER.DASHBOARD },
                      { label: 'Profile' },
                    ]}
                  />
                }
              />
              <Route
                path="settings"
                element={
                  <StagePlaceholderPage
                    title="Customer Settings"
                    description="Notification preferences and local demo data reset controls."
                    stage="Stage 3 — Customer Experience"
                    backTo={ROUTES.CUSTOMER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Customer', to: ROUTES.CUSTOMER.DASHBOARD },
                      { label: 'Settings' },
                    ]}
                  />
                }
              />
            </Route>
          </Route>

          {/* C. SERVICE PROVIDER APPLICATION */}
          <Route element={<ProtectedRoute allowedRole={ROLES.PROVIDER} />}>
            <Route path="/provider" element={<ProviderLayout />}>
              <Route index element={<ProviderDashboardPage />} />
              <Route
                path="onboarding"
                element={
                  <StagePlaceholderPage
                    title="Provider Onboarding"
                    description="Submit business registration, certifications, and service areas for admin verification."
                    stage="Stage 4 — Provider Experience"
                    backTo={ROUTES.PROVIDER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Provider', to: ROUTES.PROVIDER.DASHBOARD },
                      { label: 'Onboarding' },
                    ]}
                  />
                }
              />
              <Route
                path="profile"
                element={
                  <StagePlaceholderPage
                    title="Business Profile"
                    description="Edit business details, service coverage, equipment, certifications, and preview public profile."
                    stage="Stage 4 — Provider Experience"
                    backTo={ROUTES.PROVIDER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Provider', to: ROUTES.PROVIDER.DASHBOARD },
                      { label: 'Business Profile' },
                    ]}
                  />
                }
              />
              <Route
                path="services"
                element={
                  <StagePlaceholderPage
                    title="Service Catalog Management"
                    description="Add, edit, toggle, and price services with Fixed, Hourly, Per Unit, or Quote Required models."
                    stage="Stage 4 — Provider Experience"
                    backTo={ROUTES.PROVIDER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Provider', to: ROUTES.PROVIDER.DASHBOARD },
                      { label: 'Services' },
                    ]}
                  />
                }
              />
              <Route
                path="enquiries"
                element={
                  <StagePlaceholderPage
                    title="Customer Enquiries"
                    description="Filter incoming service requests and submit tailored quotations."
                    stage="Stage 4 — Provider Experience"
                    backTo={ROUTES.PROVIDER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Provider', to: ROUTES.PROVIDER.DASHBOARD },
                      { label: 'Enquiries' },
                    ]}
                  />
                }
              />
              <Route
                path="quotes"
                element={
                  <StagePlaceholderPage
                    title="Quotation Builder & History"
                    description="Build itemized quotations with live customer preview and validity tracking."
                    stage="Stage 4 — Provider Experience"
                    backTo={ROUTES.PROVIDER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Provider', to: ROUTES.PROVIDER.DASHBOARD },
                      { label: 'Quotations' },
                    ]}
                  />
                }
              />
              <Route
                path="bookings"
                element={
                  <StagePlaceholderPage
                    title="Provider Bookings"
                    description="Accept bookings, assign technicians, update progress milestones, and upload completion evidence."
                    stage="Stage 4 — Provider Experience"
                    backTo={ROUTES.PROVIDER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Provider', to: ROUTES.PROVIDER.DASHBOARD },
                      { label: 'Bookings' },
                    ]}
                  />
                }
              />
              <Route
                path="calendar"
                element={
                  <StagePlaceholderPage
                    title="Schedule & Dispatch Calendar"
                    description="View daily and weekly technician dispatch schedules and service slots."
                    stage="Stage 4 — Provider Experience"
                    backTo={ROUTES.PROVIDER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Provider', to: ROUTES.PROVIDER.DASHBOARD },
                      { label: 'Calendar' },
                    ]}
                  />
                }
              />
              <Route
                path="earnings"
                element={
                  <StagePlaceholderPage
                    title="Earnings & Settlements (Demo)"
                    description="Track simulated gross earnings, platform commission breakdown, and demo settlement history."
                    stage="Stage 4 — Provider Experience"
                    backTo={ROUTES.PROVIDER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Provider', to: ROUTES.PROVIDER.DASHBOARD },
                      { label: 'Earnings' },
                    ]}
                  />
                }
              />
              <Route
                path="reviews"
                element={
                  <StagePlaceholderPage
                    title="Customer Reviews"
                    description="Monitor ratings and respond to customer feedback."
                    stage="Stage 4 — Provider Experience"
                    backTo={ROUTES.PROVIDER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Provider', to: ROUTES.PROVIDER.DASHBOARD },
                      { label: 'Reviews' },
                    ]}
                  />
                }
              />
              <Route
                path="subscription"
                element={
                  <StagePlaceholderPage
                    title="Partner Subscription"
                    description="View partner plan tiers (Note: paid plans never grant verification badges automatically)."
                    stage="Stage 4 — Provider Experience"
                    backTo={ROUTES.PROVIDER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Provider', to: ROUTES.PROVIDER.DASHBOARD },
                      { label: 'Subscription' },
                    ]}
                  />
                }
              />
              <Route
                path="settings"
                element={
                  <StagePlaceholderPage
                    title="Provider Settings"
                    description="Configure availability defaults, alerts, and team contacts."
                    stage="Stage 4 — Provider Experience"
                    backTo={ROUTES.PROVIDER.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Provider', to: ROUTES.PROVIDER.DASHBOARD },
                      { label: 'Settings' },
                    ]}
                  />
                }
              />
            </Route>
          </Route>

          {/* D. ADMIN APPLICATION */}
          <Route element={<ProtectedRoute allowedRole={ROLES.ADMIN} />}>
            <Route path="/admin" element={<AdminLayout />}>
              <Route index element={<AdminDashboardPage />} />
              <Route
                path="providers"
                element={
                  <StagePlaceholderPage
                    title="Manage Providers"
                    description="Inspect provider accounts, categories, service areas, and account statuses."
                    stage="Stage 5 — Admin Experience"
                    backTo={ROUTES.ADMIN.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Admin', to: ROUTES.ADMIN.DASHBOARD },
                      { label: 'Providers' },
                    ]}
                  />
                }
              />
              <Route
                path="verifications"
                element={
                  <StagePlaceholderPage
                    title="Provider Verification Queue"
                    description="Review submitted certifications, approve, reject, or request additional documentation."
                    stage="Stage 5 — Admin Experience"
                    backTo={ROUTES.ADMIN.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Admin', to: ROUTES.ADMIN.DASHBOARD },
                      { label: 'Verifications' },
                    ]}
                    plannedFeatures={[
                      'Document inspection drawer',
                      'Approve / Reject / Suspend confirmation dialogs',
                      'Request additional documentation action',
                      'Strict separation from paid subscription plans',
                    ]}
                  />
                }
              />
              <Route
                path="customers"
                element={
                  <StagePlaceholderPage
                    title="Manage Customers"
                    description="View customer accounts, booking volume, and support flags."
                    stage="Stage 5 — Admin Experience"
                    backTo={ROUTES.ADMIN.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Admin', to: ROUTES.ADMIN.DASHBOARD },
                      { label: 'Customers' },
                    ]}
                  />
                }
              />
              <Route
                path="bookings"
                element={
                  <StagePlaceholderPage
                    title="Platform Bookings & Disputes"
                    description="Filter bookings across all providers, inspect records, and resolve disputes."
                    stage="Stage 5 — Admin Experience"
                    backTo={ROUTES.ADMIN.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Admin', to: ROUTES.ADMIN.DASHBOARD },
                      { label: 'Bookings' },
                    ]}
                  />
                }
              />
              <Route
                path="services"
                element={
                  <StagePlaceholderPage
                    title="Marketplace Services Directory"
                    description="Audit active service listings across all 12 water service categories."
                    stage="Stage 5 — Admin Experience"
                    backTo={ROUTES.ADMIN.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Admin', to: ROUTES.ADMIN.DASHBOARD },
                      { label: 'Services' },
                    ]}
                  />
                }
              />
              <Route
                path="categories"
                element={
                  <StagePlaceholderPage
                    title="Category Management"
                    description="Create, edit, enable/disable categories and manage sub-services via modal forms."
                    stage="Stage 5 — Admin Experience"
                    backTo={ROUTES.ADMIN.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Admin', to: ROUTES.ADMIN.DASHBOARD },
                      { label: 'Categories' },
                    ]}
                  />
                }
              />
              <Route
                path="transactions"
                element={
                  <StagePlaceholderPage
                    title="Platform Transactions (Demo)"
                    description="Review simulated booking payments, commission splits, and settlement logs."
                    stage="Stage 5 — Admin Experience"
                    backTo={ROUTES.ADMIN.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Admin', to: ROUTES.ADMIN.DASHBOARD },
                      { label: 'Transactions' },
                    ]}
                  />
                }
              />
              <Route
                path="advertisements"
                element={
                  <StagePlaceholderPage
                    title="Advertisement Management"
                    description="Create, approve, and pause Sponsored placements with explicit Sponsored disclosures."
                    stage="Stage 5 — Admin Experience"
                    backTo={ROUTES.ADMIN.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Admin', to: ROUTES.ADMIN.DASHBOARD },
                      { label: 'Advertisements' },
                    ]}
                  />
                }
              />
              <Route
                path="reports"
                element={
                  <StagePlaceholderPage
                    title="Analytics & Reports"
                    description="Monthly bookings, revenue trends, category distribution, and provider growth charts."
                    stage="Stage 5 — Admin Experience"
                    backTo={ROUTES.ADMIN.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Admin', to: ROUTES.ADMIN.DASHBOARD },
                      { label: 'Reports' },
                    ]}
                  />
                }
              />
              <Route
                path="settings"
                element={
                  <StagePlaceholderPage
                    title="Platform Settings"
                    description="Configure marketplace commission rules, verification policies, and demo reset."
                    stage="Stage 5 — Admin Experience"
                    backTo={ROUTES.ADMIN.DASHBOARD}
                    breadcrumbs={[
                      { label: 'Admin', to: ROUTES.ADMIN.DASHBOARD },
                      { label: 'Settings' },
                    ]}
                  />
                }
              />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </BrowserRouter>
  );
}
