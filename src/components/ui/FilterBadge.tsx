'use client';

import React from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { FilterBadgeProps } from '@/types/components';

const colorClasses = {
  blue: {
    badge: 'bg-blue-50 text-blue-700 border-blue-100 hover:bg-blue-100',
    label: 'text-blue-400',
    closeHover: 'hover:bg-blue-200',
  },
  green: {
    badge: 'bg-green-50 text-green-700 border-green-100 hover:bg-green-100',
    label: 'text-green-400',
    closeHover: 'hover:bg-green-200',
  },
  orange: {
    badge: 'bg-orange-50 text-orange-700 border-orange-100 hover:bg-orange-100',
    label: 'text-orange-400',
    closeHover: 'hover:bg-orange-200',
  },
  red: {
    badge: 'bg-red-50 text-red-700 border-red-100 hover:bg-red-100',
    label: 'text-red-400',
    closeHover: 'hover:bg-red-200',
  },
};

export default function FilterBadge({
  label,
  value,
  onRemove,
  color = 'blue',
  className,
}: FilterBadgeProps) {
  const colors = colorClasses[color];

  return (
    <span
      className={cn(
        'group inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-medium',
        'border transition-all duration-200',
        'animate-in fade-in',
        colors.badge,
        className
      )}
    >
      <span className={colors.label}>{label}:</span>
      <span>{value}</span>
      <button
        onClick={onRemove}
        className={cn(
          'p-0.5 rounded-full transition-colors',
          colors.closeHover
        )}
        aria-label={`Remove ${label} filter`}
      >
        <X
          className={cn(
            'h-3 w-3 transition-opacity opacity-60 group-hover:opacity-100'
          )}
        />
      </button>
    </span>
  );
}
