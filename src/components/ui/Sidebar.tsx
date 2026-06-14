'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { SidebarProps, NavigationItem, FilterGroup } from '@/types/components';

// ---------------------------------------------------------------------------
// Navigation mode
// ---------------------------------------------------------------------------

function NavSection({ item, depth = 0 }: { item: NavigationItem; depth?: number }) {
  const [isOpen, setIsOpen] = useState(item.isActive || false);
  const hasChildren = item.children && item.children.length > 0;

  const rowClasses = cn(
    'flex items-center justify-between gap-2 px-3 py-2 rounded-lg text-sm transition-colors',
    item.isActive
      ? 'bg-blue-50 text-blue-700 font-medium'
      : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900',
    depth > 0 && 'ml-4'
  );

  return (
    <li>
      {/* Items with children are toggle-only; leaf items with href are full-width links */}
      {item.href && !hasChildren ? (
        <Link href={item.href} className={cn(rowClasses, 'cursor-pointer')}>
          <span className="flex items-center gap-2.5 min-w-0">
            {item.icon && <span className="shrink-0">{item.icon}</span>}
            <span className="truncate">{item.label}</span>
          </span>
        </Link>
      ) : (
        <div
          className={cn(rowClasses, hasChildren && 'cursor-pointer')}
          onClick={() => hasChildren && setIsOpen(!isOpen)}
          role={hasChildren ? 'button' : undefined}
          tabIndex={hasChildren ? 0 : undefined}
          onKeyDown={(e) => {
            if (hasChildren && (e.key === 'Enter' || e.key === ' ')) {
              e.preventDefault();
              setIsOpen(!isOpen);
            }
          }}
          aria-expanded={hasChildren ? isOpen : undefined}
        >
          <span className="flex items-center gap-2.5 min-w-0">
            {item.icon && <span className="shrink-0">{item.icon}</span>}
            <span className="truncate">{item.label}</span>
          </span>
          {hasChildren && (
            <ChevronDown
              className={cn(
                'h-4 w-4 shrink-0 transition-transform duration-200',
                isOpen && 'rotate-180'
              )}
            />
          )}
        </div>
      )}

      {hasChildren && isOpen && (
        <ul className="mt-0.5">
          {item.children!.map((child, i) => (
            <NavSection key={i} item={child} depth={depth + 1} />
          ))}
        </ul>
      )}
    </li>
  );
}

// ---------------------------------------------------------------------------
// Filter mode
// ---------------------------------------------------------------------------

function FilterSection({
  group,
  activeValues,
}: {
  group: FilterGroup;
  activeValues?: string | string[];
}) {
  const [isOpen, setIsOpen] = useState(true);

  // Normalise activeValues into a Set for easy lookup
  const activeSet = new Set(
    Array.isArray(activeValues) ? activeValues : activeValues ? [activeValues] : []
  );

  return (
    <div className="border-b border-slate-100 pb-4 mb-4 last:border-0 last:mb-0 last:pb-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-sm font-semibold text-slate-700 mb-2"
        aria-expanded={isOpen}
        type="button"
      >
        {group.title}
        <ChevronDown
          className={cn(
            'h-4 w-4 transition-transform duration-200',
            isOpen && 'rotate-180'
          )}
        />
      </button>

      {isOpen && (
        <div className="space-y-2">
          {/* Checkbox / Radio */}
          {(group.type === 'checkbox' || group.type === 'radio') &&
            group.options?.map((option) => (
              <label
                key={option.value}
                className={cn(
                  'flex items-center gap-2.5 text-sm cursor-pointer',
                  activeSet.has(option.value)
                    ? 'text-blue-700 font-medium'
                    : 'text-slate-600 hover:text-slate-900'
                )}
              >
                <input
                  type={group.type === 'radio' ? 'radio' : 'checkbox'}
                  name={group.title}
                  value={option.value}
                  checked={activeSet.has(option.value)}
                  onChange={() => group.onChange(option.value)}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                {option.label}
              </label>
            ))}

          {/* Range slider */}
          {group.type === 'range' && (
            <RangeInput group={group} activeValues={activeValues} />
          )}

          {/* Date from/to */}
          {group.type === 'date' && (
            <DateInput group={group} activeValues={activeValues} />
          )}

          {/* Select dropdown */}
          {group.type === 'select' && group.options && (
            <select
              name={group.title}
              value={Array.isArray(activeValues) ? activeValues[0] ?? '' : activeValues ?? ''}
              onChange={(e) => group.onChange(e.target.value)}
              className="w-full text-sm rounded-lg border border-slate-200 px-3 py-1.5 text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="">All</option>
              {group.options.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          )}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Range input sub-component
// ---------------------------------------------------------------------------

function RangeInput({
  group,
  activeValues,
}: {
  group: FilterGroup;
  activeValues?: string | string[];
}) {
  const min = group.min ?? 0;
  const max = group.max ?? 100;

  // Parse current value from activeValues (stored as "number")
  const currentRaw = Array.isArray(activeValues) ? activeValues[0] : activeValues;
  const current = currentRaw !== undefined ? Number(currentRaw) : max;

  return (
    <div className="space-y-1.5">
      <input
        type="range"
        min={min}
        max={max}
        value={current}
        onChange={(e) => group.onChange(e.target.value)}
        className="w-full accent-blue-600"
        aria-label={group.title}
      />
      <div className="flex justify-between text-xs text-slate-500">
        <span>{min}</span>
        <span className="font-medium text-blue-700">{current}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Date from/to sub-component
// ---------------------------------------------------------------------------

function DateInput({
  group,
  activeValues,
}: {
  group: FilterGroup;
  activeValues?: string | string[];
}) {
  const values = Array.isArray(activeValues) ? activeValues : [];
  const fromValue = values[0] ?? '';
  const toValue = values[1] ?? '';

  const handleFrom = (e: React.ChangeEvent<HTMLInputElement>) => {
    group.onChange([e.target.value, toValue]);
  };

  const handleTo = (e: React.ChangeEvent<HTMLInputElement>) => {
    group.onChange([fromValue, e.target.value]);
  };

  return (
    <div className="space-y-2">
      <div className="flex flex-col gap-1">
        <label className="text-xs text-slate-500">From</label>
        <input
          type="date"
          value={fromValue}
          onChange={handleFrom}
          className="w-full text-sm rounded-lg border border-slate-200 px-3 py-1.5 text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label={`${group.title} from`}
        />
      </div>
      <div className="flex flex-col gap-1">
        <label className="text-xs text-slate-500">To</label>
        <input
          type="date"
          value={toValue}
          onChange={handleTo}
          min={fromValue || undefined}
          className="w-full text-sm rounded-lg border border-slate-200 px-3 py-1.5 text-slate-700 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          aria-label={`${group.title} to`}
        />
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Sidebar root
// ---------------------------------------------------------------------------

export default function Sidebar({
  mode,
  items = [],
  filterGroups = [],
  activeValues = {},
  onClearAll,
  className,
}: SidebarProps) {
  // Determine whether any active filter exists (for "Clear All" visibility)
  const hasActiveFilters = Object.values(activeValues).some((v) =>
    Array.isArray(v) ? v.some(Boolean) : Boolean(v)
  );

  return (
    <aside
      className={cn(
        'sidebar-width w-[280px] shrink-0 bg-white border-r border-slate-200 p-5 overflow-y-auto',
        className
      )}
      role="complementary"
      aria-label={mode === 'filter' ? 'Filter options' : 'Navigation'}
    >
      {/* ------------------------------------------------------------------ */}
      {/* Navigation mode                                                      */}
      {/* ------------------------------------------------------------------ */}
      {mode === 'navigation' && (
        <nav>
          <ul className="space-y-0.5">
            {items.map((item, i) => (
              <NavSection key={i} item={item} />
            ))}
          </ul>
        </nav>
      )}

      {/* ------------------------------------------------------------------ */}
      {/* Filter mode                                                          */}
      {/* ------------------------------------------------------------------ */}
      {mode === 'filter' && (
        <div>
          {/* Clear All button — visible only when filters are active */}
          {hasActiveFilters && onClearAll && (
            <div className="mb-4">
              <button
                type="button"
                onClick={onClearAll}
                className="w-full text-sm font-medium text-blue-600 hover:text-blue-800 border border-blue-200 hover:border-blue-400 rounded-lg py-1.5 transition-colors"
              >
                Clear All
              </button>
            </div>
          )}

          {filterGroups.map((group, i) => (
            <FilterSection
              key={i}
              group={group}
              activeValues={activeValues[group.key]}
            />
          ))}
        </div>
      )}
    </aside>
  );
}
