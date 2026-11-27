import { ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { Card } from '@/components/ui';
import { cn } from '@/utils/cn';

export function Breadcrumbs({ items = [], className }) {
  if (!items || items.length === 0) return null;

  return (
    <nav aria-label="Breadcrumb" className={cn('mb-3 flex items-center gap-1.5 text-xs', className)}>
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <span key={`${item.label}-${idx}`} className="inline-flex items-center gap-1.5">
            {idx > 0 && <ChevronRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />}
            {item.to && !isLast ? (
              <Link
                to={item.to}
                className="font-medium text-[#64748B] transition-colors hover:text-[#123B5D]"
              >
                {item.label}
              </Link>
            ) : (
              <span className={cn(isLast ? 'font-medium text-[#172B3A]' : 'text-[#64748B]')}>
                {item.label}
              </span>
            )}
          </span>
        );
      })}
    </nav>
  );
}

export function PageHeader({
  title,
  description,
  breadcrumbs,
  actions,
  badge,
  className,
}) {
  return (
    <div className={cn('mb-6', className)}>
      {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2.5">
            <h1 className="text-xl font-semibold tracking-tight text-[#172B3A] sm:text-2xl">
              {title}
            </h1>
            {badge}
          </div>
          {description && (
            <p className="mt-1 text-sm text-[#64748B]">{description}</p>
          )}
        </div>
        {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
      </div>
    </div>
  );
}

export function StatCard({
  label,
  value,
  delta,
  deltaTone = 'neutral',
  icon: Icon,
  helper,
  className,
}) {
  const deltaColor =
    deltaTone === 'positive'
      ? 'text-emerald-700 bg-emerald-50 border-emerald-200'
      : deltaTone === 'negative'
        ? 'text-red-700 bg-red-50 border-red-200'
        : 'text-slate-600 bg-slate-100 border-slate-200';

  return (
    <Card className={cn('p-4 sm:p-5', className)}>
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-xs font-medium text-[#64748B]">{label}</p>
          <p className="mt-1.5 text-2xl font-semibold tracking-tight text-[#172B3A] tabular-nums">
            {value}
          </p>
        </div>
        {Icon && (
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#2495D0]/15 bg-[#EDF7FC] text-[#2495D0]">
            <Icon className="h-4.5 w-4.5" aria-hidden="true" />
          </div>
        )}
      </div>
      {(delta || helper) && (
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {delta && (
            <span
              className={cn(
                'inline-flex items-center rounded border px-1.5 py-0.5 text-[11px] font-medium tabular-nums',
                deltaColor,
              )}
            >
              {delta}
            </span>
          )}
          {helper && <span className="text-xs text-[#64748B]">{helper}</span>}
        </div>
      )}
    </Card>
  );
}
