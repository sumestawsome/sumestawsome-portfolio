import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Tombol radio siku tajam (rounded-none) dengan aksen kotak semesta di tengah saat terpilih.
 */
export default function Radio({
  id,
  name,
  value,
  label = '',
  description = '',
  checked = false,
  onChange,
  disabled = false,
  surface,
  className = '',
  ...props
}) {
  const mode = useSurface(surface);

  const boxClass = checked
    ? 'border-semesta bg-semesta/10'
    : mode === 'dark'
      ? 'bg-zinc-950 border-zinc-700 hover:border-zinc-500'
      : 'bg-white border-zinc-300 hover:border-zinc-400';

  const labelClass = mode === 'dark' ? 'text-zinc-200' : 'text-zinc-800';
  const descClass = mode === 'dark' ? 'text-zinc-400' : 'text-zinc-500';

  return (
    <label
      htmlFor={id}
      className={cn(
        'inline-flex items-start gap-2.5 select-none',
        disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer',
        className
      )}
    >
      <span className="relative inline-flex items-center justify-center mt-0.5 shrink-0">
        <input
          id={id}
          type="radio"
          name={name}
          value={value}
          checked={checked}
          onChange={onChange}
          disabled={disabled}
          className="peer sr-only"
          {...props}
        />
        <span
          className={cn(
            'w-4 h-4 rounded-none border transition-colors duration-150 inline-flex items-center justify-center peer-focus:ring-2 peer-focus:ring-semesta/30',
            boxClass
          )}
        >
          {checked ? <span className="w-2 h-2 bg-semesta rounded-none block" /> : null}
        </span>
      </span>

      {(label || description) ? (
        <span className="space-y-0.5 leading-snug">
          {label ? <span className={cn('block text-sm font-medium', labelClass)}>{label}</span> : null}
          {description ? <span className={cn('block text-xs', descClass)}>{description}</span> : null}
        </span>
      ) : null}
    </label>
  );
}
