import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

const COLOR_MAP = {
  semesta: 'bg-semesta',
  black: 'bg-zinc-950',
  emerald: 'bg-emerald-500',
};

/**
 * Bar progres flat siku tajam (rounded-none) dengan pilihan warna semesta, black, atau emerald.
 */
export default function ProgressBar({
  value = 0,
  max = 100,
  color = 'semesta',
  label = '',
  showRatio = false,
  showPercentage = false,
  size = 'md',
  surface,
  className = '',
}) {
  const mode = useSurface(surface);
  const safeMax = max > 0 ? max : 100;
  const pct = Math.min(100, Math.max(0, Math.round((value / safeMax) * 100)));

  const trackClass = mode === 'dark' ? 'bg-zinc-800 border-zinc-700' : 'bg-zinc-200 border-zinc-300';
  const labelClass = mode === 'dark' ? 'text-zinc-300' : 'text-zinc-700';
  const fillClass =
    color === 'black' && mode === 'dark'
      ? 'bg-zinc-100'
      : COLOR_MAP[color] || COLOR_MAP.semesta;

  const heightClass = size === 'sm' ? 'h-1.5' : size === 'lg' ? 'h-3' : 'h-2';

  return (
    <div className={cn('w-full space-y-1.5', className)}>
      {label || showRatio || showPercentage ? (
        <div className="flex items-center justify-between gap-2 text-xs font-mono">
          <span className={cn('font-medium', labelClass)}>{label}</span>
          <span className={cn('tabular-nums font-semibold', labelClass)}>
            {showRatio ? `${value}/${safeMax}` : showPercentage ? `${pct}%` : null}
          </span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={safeMax}
        className={cn('w-full overflow-hidden rounded-none border', heightClass, trackClass)}
      >
        <div
          className={cn('h-full rounded-none transition-all duration-300', fillClass)}
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}
