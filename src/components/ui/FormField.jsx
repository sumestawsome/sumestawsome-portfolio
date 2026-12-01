import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Pembungkus kolom formulir lengkap dengan label, penanda wajib, petunjuk, dan pesan error.
 */
export default function FormField({
  label = '',
  htmlFor,
  required = false,
  hint = '',
  error = '',
  surface,
  children,
  className = '',
}) {
  const mode = useSurface(surface);
  const labelClass = mode === 'dark' ? 'text-zinc-200' : 'text-zinc-800';
  const hintClass = mode === 'dark' ? 'text-zinc-400' : 'text-zinc-500';
  const errorClass = mode === 'dark' ? 'text-red-400' : 'text-red-600';

  return (
    <div className={cn('space-y-1.5', className)}>
      {label ? (
        <label
          htmlFor={htmlFor}
          className={cn('block text-xs font-mono font-bold uppercase tracking-wider', labelClass)}
        >
          {label}
          {required ? <span className="text-red-500 ml-1">*</span> : null}
        </label>
      ) : null}
      {children}
      {error ? (
        <p className={cn('text-xs font-mono font-medium', errorClass)}>{error}</p>
      ) : hint ? (
        <p className={cn('text-xs font-sans', hintClass)}>{hint}</p>
      ) : null}
    </div>
  );
}
