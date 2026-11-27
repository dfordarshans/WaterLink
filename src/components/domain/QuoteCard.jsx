import { Clock } from 'lucide-react';
import { RatingDisplay, StatusBadge } from '@/components/common/StatusAndRating';
import { Button, Card } from '@/components/ui';
import { formatCurrency } from '@/utils/formatters';

export function QuoteCard({ quote, onAccept, onReject, onInspect }) {
  return (
    <Card className="flex flex-col justify-between p-5">
      <div className="space-y-3">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-sm font-semibold text-[#172B3A]">{quote.providerName}</h3>
            <div className="mt-1 flex flex-wrap items-center gap-2">
              <StatusBadge status={quote.verificationStatus} showIcon />
              <RatingDisplay rating={quote.providerRating} />
            </div>
          </div>
          <StatusBadge status={quote.status} />
        </div>

        <div className="rounded-lg border border-slate-100 bg-slate-50/80 px-3.5 py-2.5">
          <div className="flex items-baseline justify-between">
            <span className="text-xs text-[#64748B]">Total Estimated Quote</span>
            <span className="text-lg font-semibold text-[#123B5D] tabular-nums">
              {formatCurrency(quote.totalPrice)}
            </span>
          </div>
          <div className="mt-1 flex items-center gap-1.5 text-xs text-[#64748B]">
            <Clock className="h-3.5 w-3.5 text-[#2495D0]" />
            <span>Est. completion: {quote.estimatedDuration}</span>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-[#64748B]">{quote.summary}</p>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-end gap-2 border-t border-slate-100 pt-3.5">
        {onInspect && (
          <Button variant="ghost" size="sm" onClick={() => onInspect(quote)}>
            Details
          </Button>
        )}
        {onReject && quote.status === 'pending' && (
          <Button variant="outline" size="sm" onClick={() => onReject(quote)}>
            Decline
          </Button>
        )}
        {onAccept && quote.status === 'pending' && (
          <Button variant="primary" size="sm" onClick={() => onAccept(quote)}>
            Accept Quote
          </Button>
        )}
      </div>
    </Card>
  );
}
