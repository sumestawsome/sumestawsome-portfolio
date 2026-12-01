import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Kontainer kartu siku tajam (rounded-none, shadow-none) adaptif terhadap permukaan terang dan gelap.
 */
export function Card({ children, surface, className = '', ...props }) {
  const mode = useSurface(surface);
  const surfaceClass =
    mode === 'dark'
      ? 'bg-zinc-900 border-zinc-800 text-zinc-100'
      : 'bg-white border-zinc-200 text-zinc-900';

  return (
    <div
      className={cn('border rounded-none shadow-none', surfaceClass, className)}
      {...props}
    >
      {children}
    </div>
  );
}

export function CardHeader({ children, surface, className = '', ...props }) {
  const mode = useSurface(surface);
  const borderClass = mode === 'dark' ? 'border-zinc-800' : 'border-zinc-200';

  return (
    <div className={cn('px-5 py-4 border-b', borderClass, className)} {...props}>
      {children}
    </div>
  );
}

export function CardTitle({ children, surface, className = '', ...props }) {
  const mode = useSurface(surface);
  const colorClass = mode === 'dark' ? 'text-white' : 'text-zinc-900';

  return (
    <h3
      className={cn('font-sora text-base sm:text-lg font-bold tracking-tight', colorClass, className)}
      {...props}
    >
      {children}
    </h3>
  );
}

export function CardDescription({ children, surface, className = '', ...props }) {
  const mode = useSurface(surface);
  const colorClass = mode === 'dark' ? 'text-zinc-400' : 'text-zinc-500';

  return (
    <p className={cn('text-xs sm:text-sm mt-1 leading-relaxed', colorClass, className)} {...props}>
      {children}
    </p>
  );
}

export function CardContent({ children, className = '', ...props }) {
  return (
    <div className={cn('p-5', className)} {...props}>
      {children}
    </div>
  );
}

export function CardFooter({ children, surface, className = '', ...props }) {
  const mode = useSurface(surface);
  const footerClass =
    mode === 'dark'
      ? 'border-zinc-800 bg-zinc-950/60'
      : 'border-zinc-200 bg-zinc-50';

  return (
    <div className={cn('px-5 py-3.5 border-t flex items-center justify-between gap-3', footerClass, className)} {...props}>
      {children}
    </div>
  );
}

export default Card;
