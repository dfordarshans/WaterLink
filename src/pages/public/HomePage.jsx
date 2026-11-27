import { useState } from 'react';
import { ArrowRight, CheckCircle2, Layers, ShieldCheck, Sparkles } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';
import { toast } from 'sonner';
import { MARKETPLACE_IMAGES } from '@/assets/images';
import {
  PageHeader,
  RoleSwitcher,
  SearchBar,
  StatCard,
  StatusBadge,
} from '@/components/common';
import { ProviderCard } from '@/components/domain/ProviderCard';
import { ServiceCard } from '@/components/domain/ServiceCard';
import { Badge, Button, Card, CardContent, Modal, Tabs } from '@/components/ui';
import { useAuth } from '@/hooks/useAuth';
import { mockApi } from '@/services/mockApi';
import { ROLES, ROUTES } from '@/utils/constants';

export function HomePage() {
  const navigate = useNavigate();
  const { switchDemoRole } = useAuth();
  const [activeTab, setActiveTab] = useState('providers');
  const [quoteModalProvider, setQuoteModalProvider] = useState(null);

  const categories = mockApi.getCategories().slice(0, 4);
  const providers = mockApi.getProviders().slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl space-y-10 px-4 py-8 sm:px-6 lg:px-8">
      {/* Visual Hero Section */}
      <Card className="overflow-hidden border-[#123B5D]/15 bg-white">
        <div className="grid gap-8 p-6 sm:p-8 lg:grid-cols-12 lg:items-center">
          <div className="space-y-4 lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge variant="navy">Stage 1 Foundation</Badge>
              <Badge variant="aqua">One Platform. Every Water Need.</Badge>
            </div>
            <h1 className="text-2xl font-bold tracking-tight text-[#123B5D] sm:text-3xl lg:text-4xl">
              Every Water Need.
              <br />
              One Reliable Platform.
            </h1>
            <p className="max-w-xl text-sm leading-relaxed text-[#64748B]">
              Find trusted water suppliers, technicians, laboratories, and infrastructure
              contractors near you. Compare quotations and manage every water-related service
              in one place.
            </p>

            <div className="max-w-lg pt-1">
              <SearchBar placeholder="Search tankers, borewell, plumbing, RO, or lab testing..." />
            </div>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <Button
                variant="primary"
                onClick={() => {
                  const target = switchDemoRole(ROLES.CUSTOMER);
                  navigate(target);
                }}
              >
                Open Customer Portal
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  const target = switchDemoRole(ROLES.PROVIDER);
                  navigate(target);
                }}
              >
                Provider Studio
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  const target = switchDemoRole(ROLES.ADMIN);
                  navigate(target);
                }}
              >
                Admin Console
              </Button>
            </div>

            <div className="pt-2">
              <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#64748B]">
                Quick Demo Role Switcher
              </p>
              <RoleSwitcher compact />
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-xl border border-slate-200 bg-slate-100">
              <img
                src={MARKETPLACE_IMAGES.heroInfrastructure}
                alt="Modern clean water filtration and stainless-steel water infrastructure"
                className="h-72 w-full object-cover sm:h-88"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0C2840]/85 via-[#0C2840]/45 to-transparent p-4 sm:p-5">
                <div className="flex flex-wrap items-end justify-between gap-3 text-white">
                  <div>
                    <p className="text-xs font-medium text-[#39C6D8]">
                      WaterLink Marketplace Network
                    </p>
                    <p className="mt-0.5 text-sm font-semibold">
                      Supply, Testing, Treatment &amp; Infrastructure Services
                    </p>
                  </div>
                  <div className="flex items-center gap-3 rounded-lg border border-white/15 bg-white/10 px-3 py-1.5 backdrop-blur-xs">
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-wider text-slate-200">
                        Categories
                      </p>
                      <p className="text-sm font-semibold tabular-nums">12 Active</p>
                    </div>
                    <div className="h-6 w-px bg-white/20" />
                    <div className="text-right">
                      <p className="text-[10px] uppercase tracking-wider text-slate-200">
                        Demo Status
                      </p>
                      <p className="text-sm font-semibold text-[#39C6D8]">Interactive</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Metrics Strip */}
      <section aria-label="Foundation overview metrics">
        <PageHeader
          title="Marketplace Foundation & Visual Showcase"
          description="Photo-backed provider cards, service category previews, KPI tiles, and interactive UI components."
          actions={
            <Link to={ROUTES.PUBLIC.SERVICES}>
              <Button variant="subtle" size="sm">
                Explore All Routes
              </Button>
            </Link>
          }
        />

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <StatCard
            label="Service Categories"
            value="12"
            delta="Ready"
            deltaTone="positive"
            icon={Layers}
            helper="Water Supply to Irrigation"
          />
          <StatCard
            label="Demo Providers"
            value="6"
            delta="5 Verified"
            deltaTone="neutral"
            icon={ShieldCheck}
            helper="Independent of subscription"
          />
          <StatCard
            label="Reusable UI Primitives"
            value="20+"
            delta="Accessible"
            deltaTone="positive"
            icon={Sparkles}
            helper="Modals, tables, forms & cards"
          />
          <StatCard
            label="Route Coverage"
            value="43"
            delta="Guarded"
            deltaTone="positive"
            icon={CheckCircle2}
            helper="Public, Customer, Provider, Admin"
          />
        </div>
      </section>

      {/* Visual Gallery Tabs */}
      <section className="space-y-4">
        <Tabs
          activeTab={activeTab}
          onChange={setActiveTab}
          tabs={[
            { id: 'providers', label: 'Featured Providers', count: providers.length },
            { id: 'categories', label: 'Service Categories', count: categories.length },
            { id: 'badges', label: 'Status Badges & Palette' },
          ]}
        />

        {activeTab === 'providers' && (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {providers.map((prov) => (
              <ProviderCard
                key={prov.id}
                provider={prov}
                onRequestQuote={(selected) => setQuoteModalProvider(selected)}
              />
            ))}
          </div>
        )}

        {activeTab === 'categories' && (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {categories.map((cat) => (
              <ServiceCard key={cat.id} category={cat} showImage />
            ))}
          </div>
        )}

        {activeTab === 'badges' && (
          <Card>
            <CardContent className="space-y-4 p-5">
              <div>
                <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                  Restrained WaterLink Status Badges
                </p>
                <div className="flex flex-wrap gap-2">
                  <StatusBadge status="verified" showIcon />
                  <StatusBadge status="pending" showIcon />
                  <StatusBadge status="upcoming" />
                  <StatusBadge status="in_progress" />
                  <StatusBadge status="completed" />
                  <StatusBadge status="cancelled" />
                  <StatusBadge status="disputed" />
                </div>
              </div>
            </CardContent>
          </Card>
        )}
      </section>

      <Modal
        open={Boolean(quoteModalProvider)}
        onClose={() => setQuoteModalProvider(null)}
        title={`Request Quote — ${quoteModalProvider?.name || ''}`}
        description="Stage 1 modal verification. Full multi-step request builder arrives in Stage 3."
        footer={
          <>
            <Button variant="outline" size="sm" onClick={() => setQuoteModalProvider(null)}>
              Close
            </Button>
            <Button
              variant="primary"
              size="sm"
              onClick={() => {
                toast.success(`Demo quote trigger verified for ${quoteModalProvider?.name}`);
                setQuoteModalProvider(null);
              }}
            >
              Simulate Action
            </Button>
          </>
        }
      >
        <p className="text-sm text-[#64748B]">
          Provider category:{' '}
          <span className="font-medium text-[#172B3A]">
            {quoteModalProvider?.categoryName}
          </span>
          . Location:{' '}
          <span className="font-medium text-[#172B3A]">
            {quoteModalProvider?.location}
          </span>
          .
        </p>
      </Modal>
    </div>
  );
}
