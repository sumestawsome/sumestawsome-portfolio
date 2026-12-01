import { Inbox } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Tampilan status kosong (empty state) bergaya grid datar dan siku tajam (rounded-none).
 */
export default function EmptyState({
  icon = null,
  title = 'Belum ada data tersedia',
  description = 'Data yang Anda cari belum tersedia atau belum ditambahkan ke sistem.',
  action = null,
  surface,
  className = '',
}) {
  const mode = useSurface(surface);

  const boxClass =
    mode === 'dark'
      ? 'border-zinc-800 bg-zinc-900/60'
      : 'border-zinc-200 bg-zinc-50';

  const iconBoxClass =
    mode === 'dark'
      ? 'border-zinc-700 bg-zinc-950 text-semesta'
      : 'border-zinc-300 bg-white text-semesta';

  const titleClass = mode === 'dark' ? 'text-white' : 'text-zinc-900';
  const descClass = mode === 'dark' ? 'text-zinc-400' : 'text-zinc-500';

  return (
    <div
      className={cn(
        'border border-dashed rounded-none shadow-none p-8 sm:p-10 text-center flex flex-col items-center justify-center',
        boxClass,
        className
      )}
    >
      <div
        className={cn(
          'w-12 h-12 border rounded-none flex items-center justify-center mb-4',
          iconBoxClass
        )}
      >
        {icon || <Inbox className="w-6 h-6" />}
      </div>
      <h4 className={cn('font-sora text-base sm:text-lg font-bold tracking-tight', titleClass)}>
        {title}
      </h4>
      {description ? (
        <p className={cn('text-xs sm:text-sm max-w-md mt-1.5 leading-relaxed', descClass)}>
          {description}
        </p>
      ) : null}
      {action ? <div className="mt-5">{action}</div> : null}
    </div>
  );
}
