import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Area teks multi-baris siku tajam (rounded-none) dengan penghitung karakter opsional.
 */
export default function Textarea({
  rows = 4,
  error = false,
  maxLength,
  showCount = false,
  value,
  defaultValue,
  surface,
  className = '',
  ...props
}) {
  const mode = useSurface(surface);
  const currentLength =
    value !== undefined
      ? String(value).length
      : defaultValue !== undefined
        ? String(defaultValue).length
        : 0;

  const shouldShowCount = showCount || typeof maxLength === 'number';

  const surfaceClass =
    mode === 'dark'
      ? 'bg-zinc-950 text-zinc-100 placeholder:text-zinc-500 disabled:bg-zinc-900 disabled:text-zinc-500'
      : 'bg-white text-zinc-900 placeholder:text-zinc-400 disabled:bg-zinc-100 disabled:text-zinc-500';

  const borderClass = error
    ? 'border-red-500 focus:border-red-600'
    : mode === 'dark'
      ? 'border-zinc-800 focus:border-semesta'
      : 'border-zinc-300 focus:border-semesta';

  return (
    <div className="w-full space-y-1">
      <textarea
        rows={rows}
        maxLength={maxLength}
        value={value}
        defaultValue={defaultValue}
        className={cn(
          'w-full rounded-none shadow-none border p-3 text-sm font-sans leading-relaxed transition-colors duration-150 focus:outline-none disabled:cursor-not-allowed resize-y',
          surfaceClass,
          borderClass,
          className
        )}
        {...props}
      />
      {shouldShowCount ? (
        <div className="flex justify-end">
          <span
            className={cn(
              'text-[11px] font-mono tabular-nums',
              maxLength && currentLength >= maxLength
                ? 'text-red-500 font-semibold'
                : mode === 'dark'
                  ? 'text-zinc-500'
                  : 'text-zinc-400'
            )}
          >
            {currentLength}
            {maxLength ? ` / ${maxLength}` : ' karakter'}
          </span>
        </div>
      ) : null}
    </div>
  );
}
