import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

const VARIANT_CLASSES = {
  body: {
    light: 'text-sm sm:text-base text-zinc-700 leading-relaxed font-sans',
    dark: 'text-sm sm:text-base text-zinc-300 leading-relaxed font-sans',
  },
  lead: {
    light: 'text-base sm:text-lg text-zinc-700 leading-relaxed font-sans',
    dark: 'text-base sm:text-lg text-zinc-200 leading-relaxed font-sans',
  },
  muted: {
    light: 'text-sm text-zinc-500 leading-relaxed font-sans',
    dark: 'text-sm text-zinc-400 leading-relaxed font-sans',
  },
  caption: {
    light: 'text-xs text-zinc-500 leading-normal font-sans',
    dark: 'text-xs text-zinc-400 leading-normal font-sans',
  },
  mono: {
    light: 'text-xs sm:text-sm font-mono tabular-nums text-zinc-700',
    dark: 'text-xs sm:text-sm font-mono tabular-nums text-zinc-300',
  },
};

/**
 * Komponen teks paragraf dan metadata dengan dukungan permukaan terang dan gelap.
 */
export default function Text({
  as: Tag = 'p',
  variant = 'body',
  surface,
  className = '',
  children,
  ...props
}) {
  const mode = useSurface(surface);
  const cfg = VARIANT_CLASSES[variant] || VARIANT_CLASSES.body;

  return (
    <Tag className={cn(cfg[mode] || cfg.light, className)} {...props}>
      {children}
    </Tag>
  );
}
