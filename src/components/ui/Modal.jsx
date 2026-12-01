import { useEffect } from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

const SIZE_CLASSES = {
  sm: 'max-w-md',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
};

/**
 * Dialog modal overlay siku tajam (rounded-none, shadow-none) dengan penutupan ESC dan klik backdrop.
 */
export default function Modal({
  isOpen = false,
  onClose,
  title = '',
  size = 'md',
  footer = null,
  surface,
  children,
  className = '',
}) {
  const mode = useSurface(surface);

  useEffect(() => {
    if (!isOpen) return undefined;

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        onClose?.();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const panelClass =
    mode === 'dark'
      ? 'bg-zinc-900 border-zinc-800 text-zinc-100'
      : 'bg-white border-zinc-200 text-zinc-900';

  const headerBorder = mode === 'dark' ? 'border-zinc-800' : 'border-zinc-200';
  const titleClass = mode === 'dark' ? 'text-white' : 'text-zinc-900';
  const closeClass =
    mode === 'dark'
      ? 'text-zinc-400 hover:text-white hover:bg-zinc-800 border-zinc-800'
      : 'text-zinc-500 hover:text-zinc-900 hover:bg-zinc-100 border-zinc-200';
  const footerClass =
    mode === 'dark'
      ? 'border-zinc-800 bg-zinc-950/70'
      : 'border-zinc-200 bg-zinc-50';

  return (
    <div
      role="dialog"
      aria-modal="true"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-zinc-950/75 backdrop-blur-[1px]"
      onClick={(e) => {
        if (e.target === e.currentTarget) {
          onClose?.();
        }
      }}
    >
      <div
        className={cn(
          'w-full border rounded-none shadow-none flex flex-col max-h-[90vh]',
          panelClass,
          SIZE_CLASSES[size] || SIZE_CLASSES.md,
          className
        )}
      >
        <div className={cn('px-5 py-4 border-b flex items-center justify-between gap-3', headerBorder)}>
          <h3 className={cn('font-sora text-base sm:text-lg font-bold tracking-tight', titleClass)}>
            {title}
          </h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal"
            className={cn(
              'p-1.5 border rounded-none transition-colors duration-150 cursor-pointer',
              closeClass
            )}
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 overflow-y-auto flex-1">{children}</div>

        {footer ? (
          <div className={cn('px-5 py-3.5 border-t rounded-none flex items-center justify-end gap-2.5', footerClass)}>
            {footer}
          </div>
        ) : null}
      </div>
    </div>
  );
}
