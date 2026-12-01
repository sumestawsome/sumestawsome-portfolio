import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Garis pemisah horizontal atau vertikal tegas dengan opsi label teks di tengah.
 */
export default function Divider({
  orientation = 'horizontal',
  label = '',
  surface,
  className = '',
}) {
  const mode = useSurface(surface);
  const lineColor = mode === 'dark' ? 'border-zinc-800' : 'border-zinc-200';
  const labelColor = mode === 'dark' ? 'text-zinc-400' : 'text-zinc-500';

  if (orientation === 'vertical') {
    return (
      <div
        aria-orientation="vertical"
        className={cn('inline-block self-stretch border-l', lineColor, className)}
      />
    );
  }

  if (label) {
    return (
      <div className={cn('flex items-center gap-3 my-2', className)}>
        <div className={cn('flex-1 border-t', lineColor)} />
        <span className={cn('text-[11px] font-mono uppercase tracking-wider shrink-0', labelColor)}>
          {label}
        </span>
        <div className={cn('flex-1 border-t', lineColor)} />
      </div>
    );
  }

  return <hr className={cn('border-0 border-t my-2', lineColor, className)} />;
}
