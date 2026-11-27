import { forwardRef } from 'react';
import { cn } from '@/utils/cn';

const fieldBaseClass =
  'w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-[#172B3A] placeholder:text-slate-400 transition-colors focus:border-[#2495D0] focus:outline-none focus:ring-2 focus:ring-[#2495D0]/15 disabled:cursor-not-allowed disabled:bg-slate-50 disabled:text-slate-500';

export const Input = forwardRef(function Input({ className, error, ...props }, ref) {
  return (
    <input
      ref={ref}
      className={cn(
        fieldBaseClass,
        'h-9.5',
        error && 'border-red-400 focus:border-red-500 focus:ring-red-500/15',
        className,
      )}
      {...props}
    />
  );
});

export const Textarea = forwardRef(function Textarea(
  { className, error, rows = 3, ...props },
  ref,
) {
  return (
    <textarea
      ref={ref}
      rows={rows}
      className={cn(
        fieldBaseClass,
        'min-h-[84px] resize-y',
        error && 'border-red-400 focus:border-red-500 focus:ring-red-500/15',
        className,
      )}
      {...props}
    />
  );
});

export const Select = forwardRef(function Select(
  { className, error, children, ...props },
  ref,
) {
  return (
    <select
      ref={ref}
      className={cn(
        fieldBaseClass,
        'h-9.5 pr-8',
        error && 'border-red-400 focus:border-red-500 focus:ring-red-500/15',
        className,
      )}
      {...props}
    >
      {children}
    </select>
  );
});

export function FormField({ label, htmlFor, required, hint, error, className, children }) {
  return (
    <div className={cn('space-y-1.5', className)}>
      {label && (
        <label
          htmlFor={htmlFor}
          className="block text-xs font-medium tracking-tight text-[#172B3A]"
        >
          {label}
          {required && <span className="ml-0.5 text-red-500">*</span>}
        </label>
      )}
      {children}
      {error ? (
        <p className="text-xs text-red-600" role="alert">
          {error}
        </p>
      ) : hint ? (
        <p className="text-xs text-[#64748B]">{hint}</p>
      ) : null}
    </div>
  );
}
