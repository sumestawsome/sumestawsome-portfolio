import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Tabel data responsif bergaris tegas dan siku tajam (rounded-none, shadow-none).
 */
export function Table({ children, surface, className = '', ...props }) {
  const mode = useSurface(surface);
  const containerClass =
    mode === 'dark'
      ? 'border-zinc-800 bg-zinc-900'
      : 'border-zinc-200 bg-white';

  return (
    <div className={cn('border rounded-none shadow-none overflow-x-auto', containerClass, className)}>
      <table className="w-full text-left border-collapse text-xs sm:text-sm" {...props}>
        {children}
      </table>
    </div>
  );
}

export function TableHead({ children, surface, className = '', ...props }) {
  const mode = useSurface(surface);
  const headClass =
    mode === 'dark'
      ? 'bg-zinc-950/70 border-b border-zinc-800'
      : 'bg-zinc-50 border-b border-zinc-200';

  return (
    <thead className={cn(headClass, className)} {...props}>
      {children}
    </thead>
  );
}

export function TableBody({ children, surface, className = '', ...props }) {
  const mode = useSurface(surface);
  const bodyClass =
    mode === 'dark'
      ? 'divide-y divide-zinc-800/80 bg-zinc-900'
      : 'divide-y divide-zinc-200 bg-white';

  return (
    <tbody className={cn(bodyClass, className)} {...props}>
      {children}
    </tbody>
  );
}

export function TableRow({ children, surface, className = '', ...props }) {
  const mode = useSurface(surface);
  const rowClass =
    mode === 'dark'
      ? 'hover:bg-zinc-800/40 text-zinc-200'
      : 'hover:bg-zinc-50 text-zinc-800';

  return (
    <tr className={cn('transition-colors duration-150', rowClass, className)} {...props}>
      {children}
    </tr>
  );
}

export function TableHeader({ children, surface, className = '', ...props }) {
  const mode = useSurface(surface);
  const thClass = mode === 'dark' ? 'text-zinc-400' : 'text-zinc-600';

  return (
    <th
      className={cn(
        'px-4 py-3 text-xs font-mono font-semibold uppercase tracking-wider whitespace-nowrap',
        thClass,
        className
      )}
      {...props}
    >
      {children}
    </th>
  );
}

export function TableCell({ children, surface, className = '', ...props }) {
  const mode = useSurface(surface);
  const tdClass = mode === 'dark' ? 'text-zinc-300' : 'text-zinc-700';

  return (
    <td className={cn('px-4 py-3.5 align-middle', tdClass, className)} {...props}>
      {children}
    </td>
  );
}

export default Table;
