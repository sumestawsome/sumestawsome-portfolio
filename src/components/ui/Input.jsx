import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Input teks siku tajam (rounded-none, shadow-none) dengan fokus border semesta dan dukungan ikon.
 */
export default function Input({
  type = 'text',
  error = false,
  leftIcon = null,
  rightIcon = null,
  leftAddon = null,
  rightAddon = null,
  surface,
  className = '',
  ...props
}) {
  const mode = useSurface(surface);
  const left = leftIcon || leftAddon;
  const right = rightIcon || rightAddon;

  const surfaceClass =
    mode === 'dark'
      ? 'bg-zinc-950 text-zinc-100 placeholder:text-zinc-500 disabled:bg-zinc-900 disabled:text-zinc-500'
      : 'bg-white text-zinc-900 placeholder:text-zinc-400 disabled:bg-zinc-100 disabled:text-zinc-500';

  const borderClass = error
    ? 'border-red-500 focus:border-red-600'
    : mode === 'dark'
      ? 'border-zinc-800 focus:border-semesta'
      : 'border-zinc-300 focus:border-semesta';

  const iconColor = mode === 'dark' ? 'text-zinc-500' : 'text-zinc-400';

  return (
    <div className="relative flex items-center w-full">
      {left ? (
        <span className={cn('absolute left-3 inline-flex items-center pointer-events-none', iconColor)}>
          {left}
        </span>
      ) : null}
      <input
        type={type}
        className={cn(
          'w-full h-10 rounded-none shadow-none border px-3 text-sm font-sans transition-colors duration-150 focus:outline-none disabled:cursor-not-allowed',
          surfaceClass,
          borderClass,
          left && 'pl-9',
          right && 'pr-9',
          className
        )}
        {...props}
      />
      {right ? (
        <span className={cn('absolute right-3 inline-flex items-center', iconColor)}>
          {right}
        </span>
      ) : null}
    </div>
  );
}
