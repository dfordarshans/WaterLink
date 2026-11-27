import { Briefcase, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { RatingDisplay, StatusBadge } from '@/components/common/StatusAndRating';
import { Badge, Button, Card } from '@/components/ui';
import { cn } from '@/utils/cn';
import { formatCurrency, getInitials } from '@/utils/formatters';

export function ProviderCard({ provider, view = 'grid', onRequestQuote }) {
  const isList = view === 'list';

  return (
    <Card
      className={cn(
        'overflow-hidden transition-shadow duration-150 hover:shadow-md',
        isList
          ? 'flex flex-col justify-between gap-4 p-4 sm:flex-row sm:items-center sm:p-5'
          : 'flex h-full flex-col justify-between',
      )}
    >
      {provider.coverImage && (
        <Link
          to={`/providers/${provider.id}`}
          className={cn(
            'relative block shrink-0 overflow-hidden bg-slate-100',
            isList ? 'h-40 w-full rounded-lg sm:h-32 sm:w-44' : 'h-40 w-full border-b border-slate-100',
          )}
        >
          <img
            src={provider.coverImage}
            alt={provider.imageAlt || provider.name}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]"
          />
          <div className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#0C2840]/55 to-transparent" />
          <div className="absolute top-2.5 left-2.5">
            <Badge variant="blue" className="bg-white/95 shadow-xs backdrop-blur-xs">
              {provider.categoryName}
            </Badge>
          </div>
          {provider.availability && (
            <span className="absolute bottom-2.5 left-2.5 rounded-md bg-white/95 px-2 py-0.5 text-[11px] font-medium text-[#123B5D] shadow-xs">
              {provider.availability}
            </span>
          )}
        </Link>
      )}

      <div
        className={cn(
          'flex flex-1 flex-col justify-between',
          isList ? 'sm:flex-row sm:items-center sm:gap-5' : 'p-5',
        )}
      >
        <div className={isList ? 'flex-1 space-y-2.5' : 'space-y-3'}>
          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#123B5D] text-xs font-semibold text-white">
                {getInitials(provider.name)}
              </div>
              <div className="min-w-0">
                <Link
                  to={`/providers/${provider.id}`}
                  className="block truncate text-sm font-semibold text-[#172B3A] hover:text-[#2495D0]"
                >
                  {provider.name}
                </Link>
                <div className="mt-0.5 flex flex-wrap items-center gap-2">
                  {!provider.coverImage && (
                    <Badge variant="blue">{provider.categoryName}</Badge>
                  )}
                  <RatingDisplay rating={provider.rating} reviewCount={provider.reviewCount} />
                </div>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <StatusBadge status={provider.verificationStatus} showIcon />
            <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
              <Briefcase className="h-3.5 w-3.5" />
              {provider.yearsExperience} yrs exp
            </span>
            <span className="inline-flex items-center gap-1 text-xs text-[#64748B]">
              <MapPin className="h-3.5 w-3.5" />
              {provider.location}
            </span>
          </div>

          <p className="line-clamp-2 text-xs leading-relaxed text-[#64748B]">
            {provider.description}
          </p>
        </div>

        <div
          className={
            isList
              ? 'mt-3 flex shrink-0 flex-col items-start gap-2.5 border-t border-slate-100 pt-3 sm:mt-0 sm:items-end sm:border-t-0 sm:pt-0'
              : 'mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5'
          }
        >
          <div>
            <p className="text-[11px] text-[#64748B]">Starting from</p>
            <p className="text-sm font-semibold text-[#172B3A] tabular-nums">
              {formatCurrency(provider.startingPrice)}
              {provider.priceUnit && (
                <span className="ml-1 text-xs font-normal text-[#64748B]">
                  / {provider.priceUnit}
                </span>
              )}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link to={`/providers/${provider.id}`}>
              <Button variant="outline" size="sm">
                View Profile
              </Button>
            </Link>
            {onRequestQuote && (
              <Button variant="primary" size="sm" onClick={() => onRequestQuote(provider)}>
                Request Quote
              </Button>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
