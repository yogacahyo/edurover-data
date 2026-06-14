'use client';

import React, { useState } from 'react';
import { ChevronDown, X } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { FilterConfig, FilterState } from '@/types/filters';
import Button from '@/components/ui/Button';

interface FilterPanelProps {
  filters: FilterConfig[];
  activeFilters: FilterState;
  onFilterChange: (key: string, value: string | string[]) => void;
  onClearAll: () => void;
}

function FilterGroupSection({
  filter,
  activeFilters,
  onFilterChange,
}: {
  filter: FilterConfig;
  activeFilters: FilterState;
  onFilterChange: (key: string, value: string | string[]) => void;
}) {
  const [isOpen, setIsOpen] = useState(true);
  const activeValue = activeFilters[filter.key];

  const handleCheckbox = (optionValue: string) => {
    const current = Array.isArray(activeValue) ? activeValue : [];
    const next = current.includes(optionValue)
      ? current.filter((v) => v !== optionValue)
      : [...current, optionValue];
    onFilterChange(filter.key, next);
  };

  return (
    <div className="border-b border-slate-100 pb-4 mb-4 last:border-0 last:mb-0 last:pb-0">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center justify-between w-full text-sm font-semibold text-slate-700 mb-3"
        aria-expanded={isOpen}
      >
        {filter.label}
        <ChevronDown
          className={cn('h-4 w-4 transition-transform duration-200', isOpen && 'rotate-180')}
        />
      </button>

      {isOpen && filter.options && (
        <div className="space-y-2">
          {filter.options.map((option) => {
            const isChecked = Array.isArray(activeValue) && activeValue.includes(option.value);
            return (
              <label
                key={option.value}
                className="flex items-center gap-2.5 text-sm text-slate-600 hover:text-slate-900 cursor-pointer"
              >
                <input
                  type={filter.type === 'radio' ? 'radio' : 'checkbox'}
                  name={filter.key}
                  value={option.value}
                  checked={filter.type === 'radio' ? activeValue === option.value : isChecked}
                  onChange={() => {
                    if (filter.type === 'radio') {
                      onFilterChange(filter.key, option.value);
                    } else {
                      handleCheckbox(option.value);
                    }
                  }}
                  className="rounded border-slate-300 text-blue-600 focus:ring-blue-500"
                />
                {option.label}
              </label>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function FilterPanel({
  filters,
  activeFilters,
  onFilterChange,
  onClearAll,
}: FilterPanelProps) {
  const hasActive = Object.values(activeFilters).some(
    (v) => v !== undefined && (Array.isArray(v) ? v.length > 0 : v !== '')
  );

  return (
    <div className="w-[280px] shrink-0" role="complementary" aria-label="Filter options">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Filters</h3>
        {hasActive && (
          <button
            onClick={onClearAll}
            className="text-xs text-blue-600 hover:text-blue-700 font-medium flex items-center gap-1"
            aria-label="Clear all filters"
          >
            <X className="h-3 w-3" /> Clear All
          </button>
        )}
      </div>
      {filters.map((filter) => (
        <FilterGroupSection
          key={filter.key}
          filter={filter}
          activeFilters={activeFilters}
          onFilterChange={onFilterChange}
        />
      ))}
    </div>
  );
}
