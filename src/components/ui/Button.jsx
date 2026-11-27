import { forwardRef } from 'react';
import { cva } from 'class-variance-authority';
import { Loader2 } from 'lucide-react';
import { cn } from '@/utils/cn';

const buttonVariants = cva(
  'inline-flex items-center justify-center gap-2 rounded-lg font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2495D0] focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 select-none whitespace-nowrap',
  {
    variants: {
      variant: {
        primary: 'bg-[#123B5D] text-white hover:bg-[#0C2840] shadow-xs',
        secondary: 'bg-[#2495D0] text-white hover:bg-[#1D7DB0] shadow-xs',
        accent: 'bg-[#39C6D8] text-[#0C2840] hover:bg-[#2EB4C5] font-semibold',
        outline:
          'border border-slate-200 bg-white text-[#172B3A] hover:bg-slate-50 hover:border-slate-300',
        ghost: 'text-[#172B3A] hover:bg-slate-100',
        subtle: 'bg-[#EDF7FC] text-[#123B5D] hover:bg-[#DCEFF9]',
        danger: 'bg-red-600 text-white hover:bg-red-700 shadow-xs',
      },
      size: {
        sm: 'h-8 px-3 text-xs',
        md: 'h-9.5 px-4 text-sm',
        lg: 'h-11 px-5 text-sm',
        icon: 'h-9 w-9 p-0',
      },
    },
    defaultVariants: {
      variant: 'primary',
      size: 'md',
    },
  },
);

export const Button = forwardRef(function Button(
  { className, variant, size, loading = false, disabled, children, type = 'button', ...props },
  ref,
) {
  return (
    <button
      ref={ref}
      type={type}
      disabled={disabled || loading}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    >
      {loading && <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />}
      {children}
    </button>
  );
});
