import { useState } from 'react';
import { cn } from '@/lib/cn';
import { useSurface } from './useSurface';

/**
 * Navigasi tab garis bawah tegas (border-b-2 border-semesta rounded-none).
 */
export default function Tabs({
  tabs = [],
  activeTab: controlledTab,
  defaultTab,
  onChange,
  surface,
  className = '',
}) {
  const mode = useSurface(surface);
  const [internalTab, setInternalTab] = useState(() => defaultTab || tabs[0]?.key || '');
  const activeKey = controlledTab !== undefined ? controlledTab : internalTab;

  const handleSelect = (key) => {
    if (controlledTab === undefined) {
      setInternalTab(key);
    }
    onChange?.(key);
  };

  const activeItem = tabs.find((t) => t.key === activeKey);
  const borderClass = mode === 'dark' ? 'border-zinc-800' : 'border-zinc-200';

  return (
    <div className={cn('space-y-4', className)}>
      <div className={cn('border-b flex flex-wrap gap-1', borderClass)}>
        {tabs.map((tab) => {
          const isActive = tab.key === activeKey;
          const tabStyle = isActive
            ? mode === 'dark'
              ? 'border-semesta text-white bg-semesta/15'
              : 'border-semesta text-semesta bg-semesta/5'
            : mode === 'dark'
              ? 'border-transparent text-zinc-400 hover:text-zinc-200 hover:bg-zinc-800/60'
              : 'border-transparent text-zinc-600 hover:text-zinc-950 hover:bg-zinc-100';

          return (
            <button
              key={tab.key}
              type="button"
              onClick={() => handleSelect(tab.key)}
              className={cn(
                'px-3.5 py-2.5 text-xs sm:text-sm font-mono font-semibold rounded-none border-b-2 transition-colors duration-150 cursor-pointer inline-flex items-center gap-2 -mb-px',
                tabStyle
              )}
            >
              {tab.icon ? <span className="inline-flex shrink-0">{tab.icon}</span> : null}
              <span>{tab.label}</span>
              {tab.badge !== undefined ? (
                <span
                  className={cn(
                    'rounded-none px-1.5 py-0.5 text-[10px] font-mono font-bold tabular-nums',
                    isActive
                      ? 'bg-semesta text-white'
                      : mode === 'dark'
                        ? 'bg-zinc-800 text-zinc-400'
                        : 'bg-zinc-200 text-zinc-700'
                  )}
                >
                  {tab.badge}
                </span>
              ) : null}
            </button>
          );
        })}
      </div>

      {activeItem?.content ? <div>{activeItem.content}</div> : null}
    </div>
  );
}
