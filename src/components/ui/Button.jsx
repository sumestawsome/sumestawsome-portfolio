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
    light: 'bg-transparent border border-transparent text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950',
    dark: 'bg-transparent border border-transparent text-zinc-300 hover:bg-zinc-800 hover:text-white',
  },
  success: {
    light: 'bg-emerald-600 text-white border border-emerald-600 hover:bg-emerald-700',
    dark: 'bg-emerald-600 text-white border border-emerald-600 hover:bg-emerald-700',
  },
  danger: {
    light: 'bg-red-600 text-white border border-red-600 hover:bg-red-700',
    dark: 'bg-red-600 text-white border border-red-600 hover:bg-red-700',
  },
};

const SIZE_CLASSES = {
  sm: 'h-8 px-3 text-xs gap-1.5',
  md: 'h-10 px-4 text-sm gap-2',
  lg: 'h-12 px-6 text-base gap-2.5',
};

/**
 * Tombol aksi siku tajam (rounded-none, shadow-none) dengan varian warna Sumestawsome.
 */
export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  type = 'button',
  loading = false,
  isLoading = false,
  disabled = false,
  leftIcon = null,
  rightIcon = null,
  fullWidth = false,
  surface,
  className = '',
  ...props
}) {
  const mode = useSurface(surface);
  const busy = Boolean(loading || isLoading);
  const isDisabled = disabled || busy;
  const variantSet = VARIANT_CLASSES[variant] || VARIANT_CLASSES.primary;

  return (
    <button
      type={type}
      disabled={isDisabled}
      className={cn(
        'inline-flex items-center justify-center rounded-none shadow-none font-semibold font-sans transition-colors duration-150 cursor-pointer focus:outline-none focus:ring-2 focus:ring-semesta/30 disabled:opacity-50 disabled:cursor-not-allowed',
        variantSet[mode] || variantSet.light,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        fullWidth && 'w-full',
        className
      )}
      {...props}
    >
      {busy ? (
        <Loader2 className="w-4 h-4 animate-spin shrink-0" />
      ) : leftIcon ? (
        <span className="inline-flex shrink-0">{leftIcon}</span>
      ) : null}
      <span>{children}</span>
      {!busy && rightIcon ? <span className="inline-flex shrink-0">{rightIcon}</span> : null}
    </button>
  );
}
