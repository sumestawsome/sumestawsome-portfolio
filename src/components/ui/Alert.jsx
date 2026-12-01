import { AlertCircle, CheckCircle2, Info, X, XCircle } from 'lucide-react';
import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

const VARIANT_CONFIG = {
  info: {
    light: 'bg-semesta/5 border-zinc-200 border-l-semesta text-zinc-800',
    dark: 'bg-semesta/10 border-zinc-800 border-l-semesta text-zinc-200',
    iconClass: 'text-semesta',
    icon: Info,
  },
  success: {
    light: 'bg-emerald-50 border-emerald-200 border-l-emerald-600 text-emerald-950',
    dark: 'bg-emerald-950/30 border-emerald-900/60 border-l-emerald-500 text-emerald-200',
    iconClass: 'text-emerald-500',
    icon: CheckCircle2,
  },
  warning: {
    light: 'bg-amber-50 border-amber-200 border-l-amber-500 text-amber-950',
    dark: 'bg-amber-950/30 border-amber-900/60 border-l-amber-500 text-amber-200',
    iconClass: 'text-amber-500',
    icon: AlertCircle,
  },
  danger: {
    light: 'bg-red-50 border-red-200 border-l-red-600 text-red-950',
    dark: 'bg-red-950/30 border-red-900/60 border-l-red-500 text-red-200',
    iconClass: 'text-red-500',
    icon: XCircle,
  },
};

/**
 * Kotak informasi inline bergaris kiri tebal (border-l-4 rounded-none shadow-none).
 */
export default function Alert({
  variant = 'info',
  title = '',
  children,
  onClose,
  surface,
  className = '',
}) {
  const mode = useSurface(surface);
  const cfg = VARIANT_CONFIG[variant] || VARIANT_CONFIG.info;
  const Icon = cfg.icon;

  return (
    <div
      role="alert"
      className={cn(
        'border border-l-4 rounded-none shadow-none p-4 flex items-start justify-between gap-3',
        cfg[mode] || cfg.light,
        className
      )}
    >
      <div className="flex items-start gap-3 min-w-0">
        <Icon className={cn('w-5 h-5 shrink-0 mt-0.5', cfg.iconClass)} />
        <div className="space-y-0.5 text-sm">
          {title ? <p className="font-sora font-bold">{title}</p> : null}
          {children ? <div className="opacity-90 leading-relaxed">{children}</div> : null}
        </div>
      </div>
      {onClose ? (
        <button
          type="button"
          onClick={onClose}
          aria-label="Tutup pemberitahuan"
          className="p-1 rounded-none hover:bg-black/10 transition-colors duration-150 cursor-pointer shrink-0"
        >
          <X className="w-4 h-4" />
        </button>
      ) : null}
    </div>
  );
}
