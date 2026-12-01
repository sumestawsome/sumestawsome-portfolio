import { ChevronLeft, ChevronRight } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Navigasi halaman siku tajam (rounded-none, shadow-none) dengan angka tabular font-mono.
 */
export default function Pagination({
  currentPage = 1,
  totalPages = 1,
  onPageChange,
  surface,
  className = '',
}) {
  const mode = useSurface(surface);
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, idx) => idx + 1);

  const navBtnClass =
    mode === 'dark'
      ? 'border-zinc-800 bg-zinc-900 text-zinc-300 hover:bg-zinc-800 hover:text-white'
      : 'border-zinc-300 bg-white text-zinc-700 hover:bg-zinc-100 hover:text-zinc-950';

  const inactivePageClass =
    mode === 'dark'
      ? 'border-zinc-800 bg-zinc-900 text-zinc-400 hover:bg-zinc-800 hover:text-white'
      : 'border-zinc-200 bg-white text-zinc-700 hover:bg-zinc-100';

  return (
    <nav aria-label="Navigasi halaman" className={cn('flex items-center justify-center gap-1.5', className)}>
      <button
        type="button"
        disabled={currentPage <= 1}
        onClick={() => onPageChange?.(currentPage - 1)}
        aria-label="Halaman sebelumnya"
        className={cn(
          'h-9 px-2.5 rounded-none shadow-none border disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer inline-flex items-center gap-1 text-xs font-mono font-semibold',
          navBtnClass
        )}
      >
        <ChevronLeft className="w-4 h-4" />
        <span className="hidden sm:inline">Prev</span>
      </button>

      {pages.map((page) => {
        const isActive = page === currentPage;
        return (
          <button
            key={page}
            type="button"
            onClick={() => onPageChange?.(page)}
            aria-current={isActive ? 'page' : undefined}
            className={cn(
              'w-9 h-9 rounded-none shadow-none border text-xs font-mono font-semibold tabular-nums transition-colors duration-150 cursor-pointer',
              isActive ? 'bg-semesta border-semesta text-white' : inactivePageClass
            )}
          >
            {page}
          </button>
        );
      })}

      <button
        type="button"
        disabled={currentPage >= totalPages}
        onClick={() => onPageChange?.(currentPage + 1)}
        aria-label="Halaman berikutnya"
        className={cn(
          'h-9 px-2.5 rounded-none shadow-none border disabled:opacity-40 disabled:cursor-not-allowed transition-colors duration-150 cursor-pointer inline-flex items-center gap-1 text-xs font-mono font-semibold',
          navBtnClass
        )}
      >
        <span className="hidden sm:inline">Next</span>
        <ChevronRight className="w-4 h-4" />
      </button>
    </nav>
  );
}
