import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

const VARIANT_CLASSES = {
  semesta: {
    light: 'bg-semesta/10 text-semesta border border-semesta/30',
    dark: 'bg-semesta/20 text-purple-300 border border-semesta/50',
  },
  neutral: {
    light: 'bg-zinc-100 text-zinc-700 border border-zinc-200',
    dark: 'bg-zinc-800 text-zinc-300 border border-zinc-700',
  },
  black: {
    light: 'bg-zinc-950 text-white border border-zinc-950',
    dark: 'bg-zinc-950 text-white border border-zinc-700',
  },
  outline: {
    light: 'bg-transparent text-zinc-700 border border-zinc-300',
    dark: 'bg-transparent text-zinc-300 border border-zinc-700',
  },
  success: {
    light: 'bg-emerald-50 text-emerald-700 border border-emerald-300',
    dark: 'bg-emerald-950/50 text-emerald-400 border border-emerald-800/60',
  },
  warning: {
    light: 'bg-amber-50 text-amber-800 border border-amber-300',
    dark: 'bg-amber-950/50 text-amber-400 border border-amber-800/60',
  },
  danger: {
    light: 'bg-red-50 text-red-700 border border-red-300',
    dark: 'bg-red-950/50 text-red-400 border border-red-800/60',
  },
};

const SIZE_CLASSES = {
  sm: 'px-2 py-0.5 text-[10px]',
  md: 'px-2.5 py-1 text-xs',
};

/**
 * Badge label kategori dan status bergaya monospaced siku tajam (rounded-none).
 */
export default function Badge({
  children,
  variant = 'semesta',
  size = 'md',
  icon = null,
  surface,
  className = '',
  ...props
}) {
  const mode = useSurface(surface);
  const variantSet = VARIANT_CLASSES[variant] || VARIANT_CLASSES.semesta;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 rounded-none shadow-none font-mono font-semibold uppercase tracking-wider whitespace-nowrap',
        variantSet[mode] || variantSet.light,
        SIZE_CLASSES[size] || SIZE_CLASSES.md,
        className
      )}
      {...props}
    >
      {icon ? <span className="inline-flex shrink-0">{icon}</span> : null}
      <span>{children}</span>
    </span>
  );
}
