import { ArrowLeft, Layers } from 'lucide-react';
import { Link } from 'react-router-dom';
import { PageHeader } from '@/components/common';
import { Badge, Button, Card, CardContent } from '@/components/ui';

export function StagePlaceholderPage({
  title,
  description,
  stage = 'Upcoming Stage',
  breadcrumbs = [],
  backTo = '/',
  backLabel = 'Return to Overview',
  plannedFeatures = [],
}) {
  return (
    <div className="space-y-6">
      <PageHeader
        title={title}
        description={description}
        breadcrumbs={breadcrumbs}
        badge={<Badge variant="blue">{stage}</Badge>}
        actions={
          <Link to={backTo}>
            <Button variant="outline" size="sm">
              <ArrowLeft className="h-3.5 w-3.5" />
              {backLabel}
            </Button>
          </Link>
        }
      />

      <Card>
        <CardContent className="flex flex-col items-start gap-4 p-6">
          <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#EDF7FC] text-[#2495D0]">
            <Layers className="h-5 w-5" aria-hidden="true" />
          </div>
          <div>
            <h2 className="text-sm font-semibold text-[#172B3A]">
              Route &amp; Layout Scaffold Ready (Stage 1 Foundation)
            </h2>
            <p className="mt-1 max-w-2xl text-sm leading-relaxed text-[#64748B]">
              This route is wired into the shared layout, navigation guard, and breadcrumb
              system. Full interactive modules for this view will be built in{' '}
              <span className="font-medium text-[#172B3A]">{stage}</span>.
            </p>
          </div>

          {plannedFeatures.length > 0 && (
            <div className="w-full rounded-lg border border-slate-200 bg-slate-50/70 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#64748B]">
                Planned capabilities for this route
              </p>
              <ul className="mt-2 grid gap-1.5 text-xs text-[#172B3A] sm:grid-cols-2">
                {plannedFeatures.map((item) => (
                  <li key={item} className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#2495D0]" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
