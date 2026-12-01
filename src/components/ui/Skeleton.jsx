import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Placeholder loading berbentuk kotak siku tajam (rounded-none animate-pulse).
 */
export default function Skeleton({
  surface,
  className = 'h-4 w-full',
  ...props
}) {
  const mode = useSurface(surface);
  const bgClass = mode === 'dark' ? 'bg-zinc-800' : 'bg-zinc-200';

  return (
    <div
      aria-hidden="true"
      className={cn('rounded-none animate-pulse', bgClass, className)}
      {...props}
    />
  );
}
