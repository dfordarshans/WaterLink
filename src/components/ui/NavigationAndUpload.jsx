import { ChevronLeft, ChevronRight, Upload, FileText, X } from 'lucide-react';
import { cn } from '@/utils/cn';
import { Button } from './Button';

export function Tabs({ tabs = [], activeTab, onChange, className }) {
  return (
    <div
      className={cn(
        'flex items-center gap-1 overflow-x-auto border-b border-slate-200',
        className,
      )}
      role="tablist"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={cn(
              'relative inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium whitespace-nowrap transition-colors',
              isActive
                ? 'text-[#123B5D] after:absolute after:inset-x-0 after:bottom-0 after:h-0.5 after:bg-[#2495D0]'
                : 'text-[#64748B] hover:text-[#172B3A]',
            )}
          >
            <span>{tab.label}</span>
            {tab.count !== undefined && (
              <span
                className={cn(
                  'rounded-full px-1.5 py-0.5 text-[11px] font-medium tabular-nums',
                  isActive
                    ? 'bg-[#EDF7FC] text-[#123B5D]'
                    : 'bg-slate-100 text-slate-600',
                )}
              >
                {tab.count}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function Pagination({ page = 1, totalPages = 1, onPageChange, className }) {
  if (totalPages <= 1) return null;

  return (
    <div className={cn('flex items-center justify-between gap-3 pt-2', className)}>
      <p className="text-xs text-[#64748B] tabular-nums">
        Page <span className="font-medium text-[#172B3A]">{page}</span> of{' '}
        <span className="font-medium text-[#172B3A]">{totalPages}</span>
      </p>
      <div className="flex items-center gap-1.5">
        <Button
          variant="outline"
          size="sm"
          disabled={page <= 1}
          onClick={() => onPageChange(page - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft className="h-4 w-4" />
          Prev
        </Button>
        <Button
          variant="outline"
          size="sm"
          disabled={page >= totalPages}
          onClick={() => onPageChange(page + 1)}
          aria-label="Next page"
        >
          Next
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}

export function FileUpload({
  files = [],
  onFilesChange,
  accept = 'image/*,.pdf',
  multiple = true,
  label = 'Upload files or images',
  helperText = 'PNG, JPG or PDF (simulated local preview only)',
}) {
  const handleSelect = (event) => {
    const selected = Array.from(event.target.files || []).map((file) => ({
      id: `${file.name}-${file.size}-${Date.now()}`,
      name: file.name,
      size: file.size,
      type: file.type,
    }));
    if (selected.length > 0) {
      onFilesChange?.(multiple ? [...files, ...selected] : selected);
    }
    event.target.value = '';
  };

  const removeFile = (id) => {
    onFilesChange?.(files.filter((f) => f.id !== id));
  };

  return (
    <div className="space-y-2.5">
      <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-slate-50/70 px-4 py-5 text-center transition-colors hover:border-[#2495D0] hover:bg-[#EDF7FC]/40">
        <Upload className="mb-2 h-5 w-5 text-[#2495D0]" />
        <span className="text-sm font-medium text-[#172B3A]">{label}</span>
        <span className="mt-0.5 text-xs text-[#64748B]">{helperText}</span>
        <input
          type="file"
          className="sr-only"
          accept={accept}
          multiple={multiple}
          onChange={handleSelect}
        />
      </label>

      {files.length > 0 && (
        <ul className="space-y-1.5">
          {files.map((file) => (
            <li
              key={file.id}
              className="flex items-center justify-between gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs"
            >
              <div className="flex min-w-0 items-center gap-2">
                <FileText className="h-4 w-4 shrink-0 text-[#2495D0]" />
                <span className="truncate font-medium text-[#172B3A]">{file.name}</span>
              </div>
              <button
                type="button"
                onClick={() => removeFile(file.id)}
                aria-label={`Remove ${file.name}`}
                className="rounded p-1 text-slate-400 hover:bg-slate-100 hover:text-slate-700"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
