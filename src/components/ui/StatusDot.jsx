import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

const STATUS_MAP = {
  active: {
    dot: 'bg-emerald-500',
    lightText: 'text-emerald-700',
    darkText: 'text-emerald-400',
    defaultLabel: 'Aktif',
  },
  published: {
    dot: 'bg-emerald-500',
    lightText: 'text-emerald-700',
    darkText: 'text-emerald-400',
    defaultLabel: 'Published',
  },
  draft: {
    dot: 'bg-zinc-400',
    lightText: 'text-zinc-600',
    darkText: 'text-zinc-400',
    defaultLabel: 'Draft',
  },
  pending: {
    dot: 'bg-amber-500',
    lightText: 'text-amber-700',
    darkText: 'text-amber-400',
    defaultLabel: 'Pending',
  },
  error: {
    dot: 'bg-red-500',
    lightText: 'text-red-700',
    darkText: 'text-red-400',
    defaultLabel: 'Error',
  },
};

/**
 * Indikator status titik siku (square dot) dengan label monospaced.
 */
export default function StatusDot({
  status = 'active',
  label,
  pulse = false,
  surface,
  className = '',
}) {
  const mode = useSurface(surface);
  const cfg = STATUS_MAP[status] || STATUS_MAP.active;
  const textColor = mode === 'dark' ? cfg.darkText : cfg.lightText;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-2 font-mono text-xs font-semibold rounded-none',
        textColor,
        className
      )}
    >
      <span className="relative inline-flex items-center justify-center w-2.5 h-2.5">
        {pulse ? (
          <span
            className={cn('absolute inset-0 opacity-60 animate-ping rounded-none', cfg.dot)}
          />
        ) : null}
        <span className={cn('relative inline-block w-2 h-2 rounded-none', cfg.dot)} />
      </span>
      <span>{label || cfg.defaultLabel}</span>
    </span>
  );
}
