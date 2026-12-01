import { Loader2 } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

const VARIANT_CLASSES = {
  primary: {
    light: 'bg-semesta text-white border border-semesta hover:bg-semesta/90',
    dark: 'bg-semesta text-white border border-semesta hover:bg-semesta/90',
  },
  white: {
    light: 'bg-white text-zinc-950 border border-zinc-300 hover:bg-zinc-100',
    dark: 'bg-white text-zinc-950 border border-zinc-300 hover:bg-zinc-100',
  },
  black: {
    light: 'bg-zinc-950 text-white border border-zinc-950 hover:bg-zinc-800',
    dark: 'bg-zinc-950 text-white border border-zinc-700 hover:bg-zinc-800',
  },
  outline: {
    light: 'bg-transparent border border-semesta text-semesta hover:bg-semesta hover:text-white',
    dark: 'bg-transparent border border-semesta text-purple-300 hover:bg-semesta hover:text-white',
  },
  ghost: {
    light: 'bg-transparent border border-transparent text-zinc-600 hover:bg-zinc-100 hover:text-zinc-950',
    dark: 'bg-transparent border border-transparent text-zinc-400 hover:bg-zinc-800 hover:text-white',
  },
  danger: {
    light: 'bg-red-600 text-white border border-red-600 hover:bg-red-700',
    dark: 'bg-red-600 text-white border border-red-600 hover:bg-red-700',
  },
};

const SIZE_CLASSES = {
  sm: 'w-8 h-8',
  md: 'w-10 h-10',
  lg: 'w-11 h-11',
};

/**
 * Tombol ikon persegi siku tajam (rounded-none, shadow-none).
 */
export default function IconButton({
  icon,
  children,
  variant = 'white',
  size = 'md',
  type = 'button',
  ariaLabel,
  loading = false,
  disabled = false,
  surface,
  className = '',
  ...props
}) {
  const mode = useSurface(surface);
  const variantSet = VARIANT_CLASSES[variant] || VARIANT_CLASSES.white;
  const isDisabled = disabled || loading;

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-label={ariaLabel || props['aria-label'] || 'Tombol ikon'}
      className={cn(
        'inline-flex items-center justify-center rounded-none shadow-none transition-colors duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-semesta/30 disabled:opacity-50 disabled:cursor-not-allowed shrink-0',
        variantSet[mode] || variantSet.light,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        className
      )}
      {...props}
    >
      {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : icon || children}
    </button>
  );
}
