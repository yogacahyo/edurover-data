'use client';

import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { MacroIndicator } from '@/types/data';

interface MacroTickerProps {
  items: MacroIndicator[];
  className?: string;
}

function TickerItem({ item }: { item: MacroIndicator }) {
  const isUp = item.direction === 'up';
  const isDown = item.direction === 'down';

  const trendColor = isUp
    ? 'text-emerald-400'
    : isDown
      ? 'text-red-400'
      : 'text-slate-400';

  const TrendIcon = isUp ? TrendingUp : isDown ? TrendingDown : Minus;

  return (
    <span className="inline-flex items-center gap-2 px-5 whitespace-nowrap border-r border-slate-700/60 last:border-r-0">
      {/* Label */}
      <span className="text-xs font-medium text-slate-400 uppercase tracking-wide">
        {item.label}
      </span>

      {/* Value */}
      <span className="text-sm font-semibold text-white">
        {item.value}
        {item.unit ? (
          <span className="text-xs text-slate-400 ml-0.5">{item.unit}</span>
        ) : null}
      </span>

      {/* Trend icon */}
      <TrendIcon className={`h-3.5 w-3.5 flex-shrink-0 ${trendColor}`} aria-hidden="true" />
    </span>
  );
}

export default function MacroTicker({ items, className = '' }: MacroTickerProps) {
  if (!items || items.length === 0) return null;

  // Duplicate items so the scroll appears seamless
  const doubled = [...items, ...items];

  return (
    <div
      role="marquee"
      aria-label="Indikator makroekonomi Indonesia"
      className={`w-full overflow-hidden bg-slate-900/95 border-b border-slate-700/50 py-2 ${className}`}
      style={{ backdropFilter: 'blur(8px)' }}
    >
      {/* Left label */}
      <div className="relative flex items-center">
        {/* "LIVE" pill — overlaid on left edge */}
        <div
          className="
            absolute left-0 z-10 flex items-center gap-1.5
            bg-blue-600 px-3 py-[5px]
            text-[10px] font-bold text-white uppercase tracking-widest
            select-none
          "
          aria-hidden="true"
        >
          <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
          LIVE
        </div>

        {/* Scrolling strip */}
        <div className="flex w-full overflow-hidden pl-16">
          <div
            className="flex animate-marquee"
            style={{ willChange: 'transform' }}
          >
            {doubled.map((item, i) => (
              <TickerItem key={`${item.id}-${i}`} item={item} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
