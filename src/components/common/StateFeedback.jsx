import { AlertTriangle, Inbox, RefreshCw } from 'lucide-react';
import { Button } from '@/components/ui';
import { cn } from '@/utils/cn';

export function EmptyState({
  icon: Icon = Inbox,
  title = 'No items found',
  description = 'There are no records matching your current selection.',
  actionLabel,
  onAction,
  className,
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-200 bg-white px-6 py-12 text-center',
        className,
      )}
    >
      <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full bg-[#EDF7FC] text-[#2495D0]">
        <Icon className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-sm font-semibold text-[#172B3A]">{title}</h3>
      <p className="mt-1 max-w-sm text-xs leading-relaxed text-[#64748B]">{description}</p>
      {actionLabel && onAction && (
        <Button variant="outline" size="sm" onClick={onAction} className="mt-4">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export function LoadingState({ label = 'Loading workspace...', rows = 3, className }) {
  return (
    <div
      className={cn(
        'space-y-3 rounded-xl border border-slate-200 bg-white p-5',
        className,
      )}
      aria-busy="true"
      aria-label={label}
    >
      <div className="h-4 w-40 animate-pulse rounded bg-slate-200/80" />
      <div className="space-y-2.5 pt-1">
        {Array.from({ length: rows }).map((_, index) => (
          <div
            key={index}
            className="h-10 w-full animate-pulse rounded-lg bg-slate-100"
          />
        ))}
      </div>
    </div>
  );
}

export function ErrorState({
  title = 'Unable to load section',
  description = 'Something interrupted rendering this view. Please try again.',
  onRetry,
  className,
}) {
  return (
    <div
      className={cn(
        'flex flex-col items-center justify-center rounded-xl border border-red-200 bg-red-50/40 px-6 py-10 text-center',
        className,
      )}
      role="alert"
    >
      <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600">
        <AlertTriangle className="h-5 w-5" aria-hidden="true" />
      </div>
      <h3 className="text-sm font-semibold text-[#172B3A]">{title}</h3>
      <p className="mt-1 max-w-sm text-xs text-[#64748B]">{description}</p>
      {onRetry && (
        <Button variant="outline" size="sm" onClick={onRetry} className="mt-4">
          <RefreshCw className="h-3.5 w-3.5" />
          Try again
        </Button>
      )}
    </div>
  );
}
