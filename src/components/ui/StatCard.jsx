import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

const ACCENT_VALUE = {
  default: { light: 'text-zinc-950', dark: 'text-white' },
  semesta: { light: 'text-semesta', dark: 'text-purple-400' },
  emerald: { light: 'text-emerald-600', dark: 'text-emerald-400' },
  amber: { light: 'text-amber-600', dark: 'text-amber-400' },
  cyan: { light: 'text-cyan-600', dark: 'text-cyan-400' },
};

/**
 * Kartu metrik angka tabular font-mono ala dashboard admin Sumestawsome.
 */
export default function StatCard({
  title,
  value,
  subtitle = '',
  trend = '',
  icon = null,
  accent = 'default',
  surface,
  className = '',
}) {
  const mode = useSurface(surface);

  const containerClass =
    mode === 'dark'
      ? 'bg-zinc-900 border-zinc-800'
      : 'bg-white border-zinc-200';

  const titleClass = mode === 'dark' ? 'text-zinc-400' : 'text-zinc-500';
  const subClass = mode === 'dark' ? 'text-zinc-500' : 'text-zinc-500';
  const iconWrapClass =
    mode === 'dark'
      ? 'bg-zinc-950 border-zinc-800 text-semesta'
      : 'bg-semesta/10 border-semesta/20 text-semesta';

  const valMap = ACCENT_VALUE[accent] || ACCENT_VALUE.default;
  const valColor = valMap[mode] || valMap.light;

  return (
    <div
      className={cn(
        'border p-4 sm:p-5 rounded-none shadow-none flex flex-col justify-between gap-3',
        containerClass,
        className
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <span className={cn('text-xs font-mono uppercase tracking-wider block', titleClass)}>
            {title}
          </span>
          <span className={cn('text-2xl sm:text-3xl font-bold font-mono tabular-nums mt-1 block', valColor)}>
            {value}
          </span>
        </div>
        {icon ? (
          <div
            className={cn(
              'w-9 h-9 border rounded-none flex items-center justify-center shrink-0',
              iconWrapClass
            )}
          >
            {icon}
          </div>
        ) : null}
      </div>

      {(subtitle || trend) ? (
        <div
          className={cn(
            'flex items-center justify-between gap-2 pt-2 border-t border-dashed text-[11px] font-mono',
            mode === 'dark' ? 'border-zinc-800' : 'border-zinc-200'
          )}
        >
          <span className={cn('truncate', subClass)}>{subtitle}</span>
          {trend ? (
            <span className="text-semesta font-semibold shrink-0">{trend}</span>
          ) : null}
        </div>
      ) : null}
    </div>
  );
}
