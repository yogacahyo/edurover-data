'use client';

import React from 'react';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { DataCardProps } from '@/types/components';

const trendConfig = {
  up: {
    icon: TrendingUp,
    color: 'text-emerald-600',
    bg: 'bg-emerald-50',
    iconBg: 'bg-emerald-50 text-emerald-600',
    border: 'border-l-4 border-l-emerald-400',
  },
  down: {
    icon: TrendingDown,
    color: 'text-red-600',
    bg: 'bg-red-50',
    iconBg: 'bg-red-50 text-red-600',
    border: 'border-l-4 border-l-red-400',
  },
  neutral: {
    icon: Minus,
    color: 'text-slate-500',
    bg: 'bg-slate-50',
    iconBg: 'bg-slate-100 text-slate-500',
    border: 'border-l-4 border-l-slate-300',
  },
};

export default function DataCard({
  title,
  value,
  subtitle,
  trend,
  icon,
  className,
}: DataCardProps) {
  const trendInfo = trend ? trendConfig[trend.direction] : null;
  const TrendIcon = trendInfo?.icon;

  const formattedTrendValue = trend
    ? trend.direction === 'up'
      ? `+${Math.abs(trend.value)}%`
      : trend.direction === 'down'
        ? `-${Math.abs(trend.value)}%`
        : `${Math.abs(trend.value)}%`
    : null;

  return (
    <div
      className={cn(
        'rounded-xl border border-slate-200 bg-white p-6 shadow-sm',
        'transition-all duration-300 ease-in-out',
        'hover:shadow-lg hover:-translate-y-0.5',
        trendInfo ? trendInfo.border : 'border-l-4 border-l-transparent',
        className
      )}
    >
      <div className="flex items-start justify-between mb-3">
        <p className="text-sm font-medium text-slate-500 uppercase tracking-wider">
          {title}
        </p>
        {icon && (
          <div
            className={cn(
              'p-2 rounded-lg',
              trendInfo ? trendInfo.iconBg : 'bg-blue-50 text-blue-600'
            )}
          >
            {icon}
          </div>
        )}
      </div>

      <p className="text-3xl font-bold text-slate-900 tracking-tight">{value}</p>

      <div className="flex items-center gap-2 mt-2">
        {trend && trendInfo && TrendIcon && formattedTrendValue && (
          <span
            className={cn(
              'inline-flex items-center gap-1 text-xs font-semibold px-2 py-0.5 rounded-full',
              trendInfo.bg,
              trendInfo.color
            )}
          >
            <TrendIcon className="h-3 w-3" />
            {formattedTrendValue}
          </span>
        )}
        {subtitle && (
          <span className="text-xs text-slate-400">{subtitle}</span>
        )}
      </div>
    </div>
  );
}
