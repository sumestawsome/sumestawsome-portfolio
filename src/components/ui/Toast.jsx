import { useCallback, useMemo, useRef, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { cn } from '@/lib/cn';
import { ToastContext } from './useToast';

const TOAST_VARIANTS = {
  semesta: {
    container: 'bg-zinc-950 border-zinc-800 border-l-semesta text-zinc-100',
    iconClass: 'text-purple-400',
    icon: Info,
  },
  success: {
    container: 'bg-zinc-950 border-zinc-800 border-l-emerald-500 text-zinc-100',
    iconClass: 'text-emerald-400',
    icon: CheckCircle2,
  },
  warning: {
    container: 'bg-zinc-950 border-zinc-800 border-l-amber-500 text-zinc-100',
    iconClass: 'text-amber-400',
    icon: AlertCircle,
  },
  danger: {
    container: 'bg-zinc-950 border-zinc-800 border-l-red-500 text-zinc-100',
    iconClass: 'text-red-400',
    icon: XCircle,
  },
};

/**
 * Penyedia notifikasi melayang pojok kanan bawah siku tajam (rounded-none, shadow-none).
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef({});

  const dismiss = useCallback((id) => {
    if (timersRef.current[id]) {
      clearTimeout(timersRef.current[id]);
      delete timersRef.current[id];
    }
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const show = useCallback(
    (arg, maybeDescription, maybeVariant = 'semesta') => {
      const opts =
        typeof arg === 'string'
          ? {
              title: arg,
              description: typeof maybeDescription === 'string' ? maybeDescription : '',
              variant: maybeVariant,
            }
          : arg || {};

      const id = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`;
      const duration = typeof opts.duration === 'number' ? opts.duration : 3800;
      const item = {
        id,
        title: opts.title || 'Notifikasi',
        description: opts.description || '',
        variant: opts.variant || 'semesta',
      };

      setToasts((prev) => [...prev.slice(-4), item]);

      if (duration > 0) {
        timersRef.current[id] = setTimeout(() => {
          dismiss(id);
        }, duration);
      }

      return id;
    },
    [dismiss]
  );

  const api = useMemo(
    () => ({
      show,
      dismiss,
      semesta: (title, description = '', extra = {}) =>
        show(typeof title === 'object' ? { ...title, variant: 'semesta' } : { title, description, variant: 'semesta', ...extra }),
      success: (title, description = '', extra = {}) =>
        show(typeof title === 'object' ? { ...title, variant: 'success' } : { title, description, variant: 'success', ...extra }),
      warning: (title, description = '', extra = {}) =>
        show(typeof title === 'object' ? { ...title, variant: 'warning' } : { title, description, variant: 'warning', ...extra }),
      danger: (title, description = '', extra = {}) =>
        show(typeof title === 'object' ? { ...title, variant: 'danger' } : { title, description, variant: 'danger', ...extra }),
    }),
    [show, dismiss]
  );

  return (
    <ToastContext.Provider value={api}>
      {children}

      {/* Viewport Toast Pojok Kanan Bawah */}
      <div
        aria-live="polite"
        aria-label="Notifikasi sistem"
        className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2.5 w-[calc(100vw-2rem)] max-w-sm pointer-events-none"
      >
        {toasts.map((item) => {
          const cfg = TOAST_VARIANTS[item.variant] || TOAST_VARIANTS.semesta;
          const Icon = cfg.icon;
          return (
            <div
              key={item.id}
              role="status"
              className={cn(
                'pointer-events-auto border border-l-4 rounded-none shadow-none p-3.5 flex items-start justify-between gap-3',
                cfg.container
              )}
            >
              <div className="flex items-start gap-2.5 min-w-0">
                <Icon className={cn('w-4 h-4 shrink-0 mt-0.5', cfg.iconClass)} />
                <div className="min-w-0 space-y-0.5">
                  <p className="font-sora text-xs sm:text-sm font-bold text-white leading-snug">
                    {item.title}
                  </p>
                  {item.description ? (
                    <p className="font-mono text-[11px] text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  ) : null}
                </div>
              </div>
              <button
                type="button"
                onClick={() => dismiss(item.id)}
                aria-label="Tutup notifikasi"
                className="p-1 text-zinc-500 hover:text-white rounded-none transition-colors cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          );
        })}
      </div>
    </ToastContext.Provider>
  );
}

export default ToastProvider;
