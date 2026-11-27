import { Calendar, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { StatusBadge } from '@/components/common/StatusAndRating';
import { Button, Card } from '@/components/ui';
import { formatCurrency, formatDate } from '@/utils/formatters';

export function BookingCard({ booking, detailHref, actions }) {
  return (
    <Card className="p-4 sm:p-5">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-start">
        <div className="space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-[#2495D0] tabular-nums">
              {booking.id}
            </span>
            <StatusBadge status={booking.status} />
          </div>
          <h3 className="text-sm font-semibold text-[#172B3A]">{booking.serviceName}</h3>
          <p className="text-xs text-[#64748B]">{booking.providerName}</p>
        </div>
        <div className="text-left sm:text-right">
          <p className="text-sm font-semibold text-[#172B3A] tabular-nums">
            {formatCurrency(booking.amount)}
          </p>
          <p className="text-[11px] text-[#64748B]">Demo Booking Value</p>
        </div>
      </div>

      <div className="mt-3.5 flex flex-wrap items-center gap-x-5 gap-y-1.5 border-t border-slate-100 pt-3 text-xs text-[#64748B]">
        <span className="inline-flex items-center gap-1.5">
          <Calendar className="h-3.5 w-3.5 text-[#2495D0]" />
          {formatDate(booking.scheduledDate)}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <MapPin className="h-3.5 w-3.5 text-[#2495D0]" />
          {booking.location}
        </span>
      </div>

      {(detailHref || actions) && (
        <div className="mt-3.5 flex flex-wrap items-center justify-end gap-2">
          {actions}
          {detailHref && (
            <Link to={detailHref}>
              <Button variant="outline" size="sm">
                View Details
              </Button>
            </Link>
          )}
        </div>
      )}
    </Card>
  );
}
