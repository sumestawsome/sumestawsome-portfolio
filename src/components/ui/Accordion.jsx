import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Daftar panel lipat (accordion) bergaris tegas dan siku tajam (rounded-none).
 */
export default function Accordion({
  items = [],
  allowMultiple = false,
  defaultOpenIds = [],
  surface,
  className = '',
}) {
  const mode = useSurface(surface);
  const [openIds, setOpenIds] = useState(() =>
    defaultOpenIds.length > 0 ? defaultOpenIds : items[0]?.id ? [items[0].id] : []
  );

  const toggleItem = (id) => {
    setOpenIds((prev) => {
      const isOpen = prev.includes(id);
      if (allowMultiple) {
        return isOpen ? prev.filter((item) => item !== id) : [...prev, id];
      }
      return isOpen ? [] : [id];
    });
  };

  const containerClass =
    mode === 'dark'
      ? 'border-zinc-800 bg-zinc-900 divide-zinc-800'
      : 'border-zinc-200 bg-white divide-zinc-200';

  const triggerClass =
    mode === 'dark'
      ? 'text-zinc-100 hover:bg-zinc-800/60'
      : 'text-zinc-900 hover:bg-zinc-50';

  const contentClass =
    mode === 'dark'
      ? 'text-zinc-300 border-zinc-800 bg-zinc-950/40'
      : 'text-zinc-600 border-zinc-200 bg-zinc-50/70';

  return (
    <div className={cn('border divide-y rounded-none shadow-none', containerClass, className)}>
      {items.map((item, idx) => {
        const key = item.id ?? idx;
        const isOpen = openIds.includes(key);

        return (
          <div key={key} className="rounded-none">
            <button
              type="button"
              aria-expanded={isOpen}
              onClick={() => toggleItem(key)}
              className={cn(
                'w-full px-4 py-3.5 flex items-center justify-between gap-3 text-left transition-colors duration-150 cursor-pointer',
                triggerClass
              )}
            >
              <span className="font-sora text-sm font-bold tracking-tight">{item.title}</span>
              <ChevronDown
                className={cn(
                  'w-4 h-4 shrink-0 text-semesta transition-transform duration-150',
                  isOpen && 'rotate-180'
                )}
              />
            </button>
            {isOpen ? (
              <div className={cn('px-4 py-3.5 border-t text-sm leading-relaxed', contentClass)}>
                {item.content}
              </div>
            ) : null}
          </div>
        );
      })}
    </div>
  );
}
