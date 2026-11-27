import { Link } from 'react-router-dom';
import { cn } from '@/utils/cn';
import { ROUTES } from '@/utils/constants';

export function WaterLinkLogo({ to = ROUTES.PUBLIC.HOME, inverted = false, compact = false, className }) {
  return (
    <Link
      to={to}
      className={cn('inline-flex items-center gap-2.5 focus-visible:outline-none', className)}
    >
      <span
        className={cn(
          'flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border',
          inverted
            ? 'border-white/15 bg-white/10'
            : 'border-[#123B5D]/10 bg-[#123B5D]',
        )}
        aria-hidden="true"
      >
        <svg viewBox="0 0 24 24" className="h-4.5 w-4.5" fill="none">
          <path
            d="M4 9.5C6.5 9.5 6.5 6.5 9 6.5C11.5 6.5 11.5 9.5 14 9.5C16.5 9.5 16.5 6.5 20 6.5"
            stroke="#39C6D8"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
          <path
            d="M4 15.5C6.5 15.5 6.5 12.5 9 12.5C11.5 12.5 11.5 15.5 14 15.5C16.5 15.5 16.5 12.5 20 12.5"
            stroke="#FFFFFF"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>
      </span>
      {!compact && (
        <span className="flex flex-col leading-none">
          <span
            className={cn(
              'text-[15px] font-bold tracking-tight',
              inverted ? 'text-white' : 'text-[#123B5D]',
            )}
          >
            WaterLink
          </span>
          <span
            className={cn(
              'mt-0.5 text-[10px] font-medium tracking-wide uppercase',
              inverted ? 'text-slate-300' : 'text-[#64748B]',
            )}
          >
            Water Services OS
          </span>
        </span>
      )}
    </Link>
  );
}
