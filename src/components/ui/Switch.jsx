import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Sakelar toggle on/off berbentuk kotak siku tegas (rounded-none).
 */
export default function Switch({
  id,
  checked = false,
  onChange,
  label = '',
  description = '',
  disabled = false,
  surface,
  className = '',
}) {
  const mode = useSurface(surface);

  const trackClass = checked
    ? 'bg-semesta border-semesta'
    : mode === 'dark'
      ? 'bg-zinc-800 border-zinc-700'
      : 'bg-zinc-200 border-zinc-300';

  const thumbClass = checked
    ? 'translate-x-5 bg-white'
    : mode === 'dark'
      ? 'translate-x-0.5 bg-zinc-400'
      : 'translate-x-0.5 bg-zinc-700';

  const labelClass = mode === 'dark' ? 'text-zinc-200' : 'text-zinc-800';
  const descClass = mode === 'dark' ? 'text-zinc-400' : 'text-zinc-500';

  const handleToggle = () => {
    if (disabled) return;
    onChange?.(!checked);
  };

  return (
    <div
      className={cn(
        'inline-flex items-start gap-3',
        disabled ? 'opacity-50 cursor-not-allowed' : '',
        className
      )}
    >
      <button
        id={id}
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={handleToggle}
        className={cn(
          'relative inline-flex items-center w-11 h-6 rounded-none border transition-colors duration-150 focus:outline-none focus:ring-2 focus:ring-semesta/30 shrink-0',
          disabled ? 'cursor-not-allowed' : 'cursor-pointer',
          trackClass
        )}
      >
        <span
          className={cn(
            'inline-block w-4 h-4 rounded-none transition-transform duration-150',
            thumbClass
          )}
        />
      </button>

      {(label || description) ? (
        <div
          onClick={handleToggle}
          className={cn('space-y-0.5 leading-snug', !disabled && 'cursor-pointer')}
        >
          {label ? <span className={cn('block text-sm font-medium', labelClass)}>{label}</span> : null}
          {description ? <span className={cn('block text-xs', descClass)}>{description}</span> : null}
        </div>
      ) : null}
    </div>
  );
}
