import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

const LEVEL_CLASSES = {
  h1: 'text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight leading-[1.15]',
  h2: 'text-2xl sm:text-3xl font-bold tracking-tight leading-tight',
  h3: 'text-xl sm:text-2xl font-bold tracking-tight leading-snug',
  h4: 'text-base sm:text-lg font-bold tracking-tight leading-snug',
};

/**
 * Komponen tipografi judul dengan font Sora Bold dan tracking rapat khas Sumestawsome.
 */
export default function Heading({
  as = 'h2',
  surface,
  className = '',
  children,
  ...props
}) {
  const mode = useSurface(surface);
  const Tag = LEVEL_CLASSES[as] ? as : 'h2';
  const colorClass = mode === 'dark' ? 'text-white' : 'text-zinc-900';

  return (
    <Tag
      className={cn(
        'font-sora rounded-none shadow-none',
        LEVEL_CLASSES[Tag],
        colorClass,
        className
      )}
      {...props}
    >
      {children}
    </Tag>
  );
}
