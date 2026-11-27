import { SlidersHorizontal, RotateCcw } from 'lucide-react';
import { Button, Card, Select } from '@/components/ui';
import { cn } from '@/utils/cn';

export function FilterPanel({
  title = 'Filters',
  onReset,
  children,
  className,
}) {
  return (
    <Card className={cn('p-4', className)}>
      <div className="mb-3.5 flex items-center justify-between border-b border-slate-100 pb-2.5">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#172B3A]">
          <SlidersHorizontal className="h-3.5 w-3.5 text-[#2495D0]" />
          <span>{title}</span>
        </div>
        {onReset && (
          <Button variant="ghost" size="sm" onClick={onReset} className="h-7 px-2 text-xs">
            <RotateCcw className="h-3 w-3" />
            Reset
          </Button>
        )}
      </div>
      <div className="space-y-4">{children}</div>
    </Card>
  );
}

export function FilterSelectGroup({ label, value, onChange, options = [] }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs font-medium text-[#172B3A]">{label}</label>
      <Select value={value} onChange={(e) => onChange(e.target.value)}>
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </Select>
    </div>
  );
}
