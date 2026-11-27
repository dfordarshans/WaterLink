import { CheckCircle2, Clock, ShieldAlert, Star, XCircle } from 'lucide-react';
import { Badge } from '@/components/ui';
import { cn } from '@/utils/cn';

const STATUS_CONFIG = {
  verified: { label: 'Verified', variant: 'success', icon: CheckCircle2 },
  pending: { label: 'Verification Pending', variant: 'warning', icon: Clock },
  unverified: { label: 'Unverified', variant: 'neutral', icon: ShieldAlert },
  suspended: { label: 'Suspended', variant: 'error', icon: XCircle },

  upcoming: { label: 'Upcoming', variant: 'blue' },
  in_progress: { label: 'In Progress', variant: 'aqua' },
  confirmed: { label: 'Confirmed', variant: 'blue' },
  completed: { label: 'Completed', variant: 'success' },
  cancelled: { label: 'Cancelled', variant: 'error' },
  disputed: { label: 'Disputed', variant: 'warning' },

  new: { label: 'New', variant: 'blue' },
  responded: { label: 'Responded', variant: 'aqua' },
  accepted: { label: 'Accepted', variant: 'success' },
  rejected: { label: 'Rejected', variant: 'error' },
  declined: { label: 'Declined', variant: 'error' },
  expired: { label: 'Expired', variant: 'neutral' },
  active: { label: 'Active', variant: 'success' },
  paused: { label: 'Paused', variant: 'warning' },
  settled: { label: 'Settled', variant: 'success' },
};

export function StatusBadge({ status, label: customLabel, showIcon = false, className }) {
  const normalized = String(status || 'pending').toLowerCase().replace(/\s+/g, '_');
  const config = STATUS_CONFIG[normalized] || {
    label: status || 'Unknown',
    variant: 'neutral',
  };
  const Icon = config.icon;

  return (
    <Badge variant={config.variant} className={className}>
      {showIcon && Icon && <Icon className="h-3 w-3" aria-hidden="true" />}
      {customLabel || config.label}
    </Badge>
  );
}

export function RatingDisplay({ rating = 0, reviewCount, size = 'sm', className }) {
  const starSize = size === 'md' ? 'h-4 w-4' : 'h-3.5 w-3.5';

  return (
    <div className={cn('inline-flex items-center gap-1.5', className)}>
      <Star
        className={cn(starSize, 'fill-amber-400 text-amber-400')}
        aria-hidden="true"
      />
      <span className="text-xs font-semibold text-[#172B3A] tabular-nums">
        {Number(rating).toFixed(1)}
      </span>
      {reviewCount !== undefined && (
        <span className="text-xs text-[#64748B] tabular-nums">({reviewCount})</span>
      )}
    </div>
  );
}
