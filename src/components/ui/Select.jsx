import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Dropdown pilihan baku siku tajam (rounded-none, shadow-none).
 */
export default function Select({
  options = [],
  placeholder = '',
  error = false,
  surface,
  className = '',
  children,
  ...props
}) {
  const mode = useSurface(surface);

  const surfaceClass =
    mode === 'dark'
      ? 'bg-zinc-950 text-zinc-100 disabled:bg-zinc-900 disabled:text-zinc-500'
      : 'bg-white text-zinc-900 disabled:bg-zinc-100 disabled:text-zinc-500';

  const borderClass = error
    ? 'border-red-500 focus:border-red-600'
    : mode === 'dark'
      ? 'border-zinc-800 focus:border-semesta'
      : 'border-zinc-300 focus:border-semesta';

  return (
    <div className="relative flex items-center w-full">
      <select
        className={cn(
          'w-full h-10 appearance-none rounded-none shadow-none border pl-3 pr-9 text-sm font-sans transition-colors duration-150 focus:outline-none disabled:cursor-not-allowed cursor-pointer',
          surfaceClass,
          borderClass,
          className
        )}
        {...props}
      >
        {placeholder ? (
          <option value="" disabled>
            {placeholder}
          </option>
        ) : null}
        {options.length > 0
          ? options.map((opt) => (
              <option key={opt.value} value={opt.value} disabled={opt.disabled}>
                {opt.label}
              </option>
            ))
          : children}
      </select>
      <ChevronDown
        className={cn(
          'w-4 h-4 absolute right-3 pointer-events-none',
          mode === 'dark' ? 'text-zinc-400' : 'text-zinc-500'
        )}
      />
    </div>
  );
}
