'use client';

import React, { useState, useRef, useEffect, useCallback } from 'react';
import { Search, X, SlidersHorizontal } from 'lucide-react';
import { cn } from '@/lib/cn';
import type { SearchbarProps } from '@/types/components';

export default function Searchbar({
  value,
  onChange,
  onClear,
  placeholder = 'Search...',
  showAdvancedFilters = false,
  advancedFiltersContent,
  className,
}: SearchbarProps) {
  const [isAdvancedOpen, setIsAdvancedOpen] = useState(false);
  // Internal display value for instant feedback; debounced onChange propagates upward
  const [inputValue, setInputValue] = useState(value);
  const inputRef = useRef<HTMLInputElement>(null);
  const debounceRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);

  // Keep internal state in sync when the external value changes (e.g. clear from parent)
  useEffect(() => {
    setInputValue(value);
  }, [value]);

  const handleChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const val = e.target.value;
      // Update display immediately
      setInputValue(val);
      // Debounce the upward callback
      if (debounceRef.current) clearTimeout(debounceRef.current);
      debounceRef.current = setTimeout(() => onChange(val), 300);
    },
    [onChange]
  );

  const handleClear = useCallback(() => {
    setInputValue('');
    if (debounceRef.current) clearTimeout(debounceRef.current);
    onClear();
  }, [onClear]);

  // Keyboard shortcut: pressing "/" outside an input/textarea focuses this search bar
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      const tag = target.tagName;
      const isEditable =
        tag === 'INPUT' || tag === 'TEXTAREA' || target.isContentEditable;

      if (e.key === '/' && !isEditable) {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, []);

  // Detect macOS to show ⌘K vs /
  const isMac =
    typeof navigator !== 'undefined' &&
    /Mac|iPhone|iPad|iPod/.test(navigator.platform);
  const shortcutHint = isMac ? '⌘K' : '/';

  return (
    <div className={cn('relative', className)}>
      <div
        className={cn(
          'flex items-center gap-3 px-4 py-3 rounded-xl border border-slate-200',
          'bg-white shadow-sm transition-all duration-200',
          'focus-within:border-blue-400 focus-within:ring-2 focus-within:ring-blue-100'
        )}
      >
        <Search className="h-5 w-5 text-slate-400 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={inputValue}
          onChange={handleChange}
          placeholder={placeholder}
          className="flex-1 bg-transparent outline-none text-sm text-slate-900 placeholder:text-slate-400"
          aria-label="Search"
        />
        {/* Keyboard shortcut hint — only shown when input is empty */}
        {!inputValue && (
          <span
            className="shrink-0 text-xs text-slate-400 border border-slate-200 rounded px-1.5 py-0.5 select-none pointer-events-none"
            aria-hidden="true"
          >
            {shortcutHint}
          </span>
        )}
        {inputValue && (
          <button
            onClick={handleClear}
            className="p-1 rounded-md hover:bg-slate-100 transition-colors"
            aria-label="Clear search"
          >
            <X className="h-4 w-4 text-slate-400" />
          </button>
        )}
        {showAdvancedFilters && (
          <button
            onClick={() => setIsAdvancedOpen(!isAdvancedOpen)}
            className={cn(
              'flex items-center gap-1.5 px-2 py-1.5 rounded-lg text-xs font-medium transition-colors',
              isAdvancedOpen
                ? 'bg-blue-100 text-blue-600'
                : 'hover:bg-slate-100 text-slate-500'
            )}
            aria-expanded={isAdvancedOpen}
            aria-controls="advanced-filters-dropdown"
            aria-label="Toggle filters"
          >
            <SlidersHorizontal className="h-4 w-4" />
            Filters
          </button>
        )}
      </div>

      {/* Advanced Filters Dropdown */}
      {isAdvancedOpen && advancedFiltersContent && (
        <div id="advanced-filters-dropdown" className="absolute top-full left-0 right-0 mt-2 p-4 rounded-xl border border-slate-200 bg-white shadow-lg z-20 animate-in fade-in slide-in-from-top-1">
          {advancedFiltersContent}
        </div>
      )}
    </div>
  );
}
